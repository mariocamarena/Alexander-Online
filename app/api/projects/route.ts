import { NextResponse } from 'next/server'
import { ProjectsService } from '@/lib/data/projects'

// GET - Public endpoint to get all projects
export async function GET() {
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
}
