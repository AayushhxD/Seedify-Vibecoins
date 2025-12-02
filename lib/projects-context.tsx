"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import type { Project, Tile, TileSubmission } from "./types"
import { mockProjects, mockTiles } from "./mock-data"

interface ProjectsContextType {
  projects: Project[]
  getProject: (id: string) => Project | undefined
  getTilesForProject: (projectId: string) => Tile[]
  createProject: (project: Omit<Project, "id" | "createdAt" | "tiles" | "votes" | "contributors">) => Project
  createTile: (tile: Omit<Tile, "id" | "submissions">) => Tile
  submitToTile: (
    submission: Omit<TileSubmission, "id" | "createdAt" | "aiScore" | "aiReport" | "votes" | "status">,
  ) => TileSubmission
  updateTileStatus: (tileId: string, status: Tile["status"]) => void
  updateSubmissionScore: (submissionId: string, score: number, report: string) => void
}

const ProjectsContext = createContext<ProjectsContextType | null>(null)

export function ProjectsProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useState<Project[]>(mockProjects)
  const [tiles, setTiles] = useState<Tile[]>(mockTiles)
  const [submissions, setSubmissions] = useState<TileSubmission[]>([])

  const getProject = (id: string) => projects.find((p) => p.id === id)

  const getTilesForProject = (projectId: string) => tiles.filter((t) => t.projectId === projectId)

  const createProject = (projectData: Omit<Project, "id" | "createdAt" | "tiles" | "votes" | "contributors">) => {
    const newProject: Project = {
      ...projectData,
      id: crypto.randomUUID(),
      createdAt: new Date(),
      tiles: [],
      votes: 0,
      contributors: 0,
    }
    setProjects((prev) => [...prev, newProject])
    return newProject
  }

  const createTile = (tileData: Omit<Tile, "id" | "submissions">) => {
    const newTile: Tile = {
      ...tileData,
      id: crypto.randomUUID(),
      submissions: [],
    }
    setTiles((prev) => [...prev, newTile])
    return newTile
  }

  const submitToTile = (
    submissionData: Omit<TileSubmission, "id" | "createdAt" | "aiScore" | "aiReport" | "votes" | "status">,
  ) => {
    const newSubmission: TileSubmission = {
      ...submissionData,
      id: crypto.randomUUID(),
      createdAt: new Date(),
      aiScore: null,
      aiReport: null,
      votes: 0,
      status: "pending",
    }
    setSubmissions((prev) => [...prev, newSubmission])

    // Update tile status
    setTiles((prev) =>
      prev.map((t) =>
        t.id === submissionData.tileId
          ? { ...t, status: "submitted" as const, submissions: [...t.submissions, newSubmission] }
          : t,
      ),
    )

    return newSubmission
  }

  const updateTileStatus = (tileId: string, status: Tile["status"]) => {
    setTiles((prev) => prev.map((t) => (t.id === tileId ? { ...t, status } : t)))
  }

  const updateSubmissionScore = (submissionId: string, score: number, report: string) => {
    setSubmissions((prev) =>
      prev.map((s) =>
        s.id === submissionId
          ? { ...s, aiScore: score, aiReport: report, status: score >= 0.85 ? "verified" : "pending" }
          : s,
      ),
    )
  }

  return (
    <ProjectsContext.Provider
      value={{
        projects,
        getProject,
        getTilesForProject,
        createProject,
        createTile,
        submitToTile,
        updateTileStatus,
        updateSubmissionScore,
      }}
    >
      {children}
    </ProjectsContext.Provider>
  )
}

export function useProjects() {
  const context = useContext(ProjectsContext)
  if (!context) throw new Error("useProjects must be used within ProjectsProvider")
  return context
}
