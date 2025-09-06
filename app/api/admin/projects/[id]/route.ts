import { NextRequest, NextResponse } from 'next/server'
import { withAdminAuth } from '@/lib/auth/middleware'
import { ProjectsService } from '@/lib/data/projects'

// GET - Get specific project
export const GET = withAdminAuth(async (
  request: NextRequest,
  { params }: { params: { id: string } }
) => {
  try {
    const projectId = parseInt(params.id)
    
    if (isNaN(projectId)) {
      return NextResponse.json(
        { error: 'Invalid project ID' },
        { status: 400 }
      )
    }

    const project = await ProjectsService.getProjectById(projectId)
    
    if (!project) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({ project }, { status: 200 })
  } catch (error) {
    console.error('Error fetching project:', error)
    return NextResponse.json(
      { error: 'Failed to fetch project' },
      { status: 500 }
    )
  }
})

// PUT - Update specific project
export const PUT = withAdminAuth(async (
  request: NextRequest,
  { params }: { params: { id: string } }
) => {
  try {
    const projectId = parseInt(params.id)
    
    if (isNaN(projectId)) {
      return NextResponse.json(
        { error: 'Invalid project ID' },
        { status: 400 }
      )
    }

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

    // Validate aspect ratio if provided
    if (aspectRatio && !['portrait', 'landscape', 'square'].includes(aspectRatio)) {
      return NextResponse.json(
        { error: 'Invalid aspect ratio' },
        { status: 400 }
      )
    }

    const updates: any = {}
    
    if (title !== undefined) updates.title = String(title).trim()
    if (category !== undefined) updates.category = String(category).trim()
    if (description !== undefined) updates.description = String(description).trim()
    if (aspectRatio !== undefined) updates.aspectRatio = aspectRatio
    if (featured !== undefined) updates.featured = Boolean(featured)
    if (year !== undefined) updates.year = String(year)
    if (technologies !== undefined) updates.technologies = Array.isArray(technologies) ? technologies : []

    const updatedProject = await ProjectsService.updateProject(projectId, updates)
    
    if (!updatedProject) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(
      { 
        message: 'Project updated successfully',
        project: updatedProject
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error updating project:', error)
    return NextResponse.json(
      { error: 'Failed to update project' },
      { status: 500 }
    )
  }
})

// DELETE - Delete specific project
export const DELETE = withAdminAuth(async (
  request: NextRequest,
  { params }: { params: { id: string } }
) => {
  try {
    const projectId = parseInt(params.id)
    
    if (isNaN(projectId)) {
      return NextResponse.json(
        { error: 'Invalid project ID' },
        { status: 400 }
      )
    }

    const deleted = await ProjectsService.deleteProject(projectId)
    
    if (!deleted) {
      return NextResponse.json(
        { error: 'Project not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(
      { message: 'Project deleted successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Error deleting project:', error)
    return NextResponse.json(
      { error: 'Failed to delete project' },
      { status: 500 }
    )
  }
})
