"use client"
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { get, set } from 'idb-keyval'

export interface GitHubConfig {
  token: string
  username: string
  repo: string
  branch: string
  targetFolder: string
  commitMessageTemplate: string
}

export interface UploadHistory {
  [date: string]: number
}

export interface GithubContextType {
  config: GitHubConfig
  setConfig: (config: GitHubConfig) => void
  user: any
  repositories: any[]
  branches: string[]
  isConfigured: boolean
  fetchRepositories: () => void
  uploadHistory: UploadHistory
  recordUploads: (count: number) => void
}

const defaultConfig: GitHubConfig = {
  token: '',
  username: '',
  repo: '',
  branch: 'main',
  targetFolder: '',
  commitMessageTemplate: 'Upload {filename}'
}

const GithubContext = createContext<GithubContextType | undefined>(undefined)

export function GithubProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfigState] = useState<GitHubConfig>(defaultConfig)
  const [user, setUser] = useState<any>(null)
  const [repositories, setRepositories] = useState<any[]>([])
  const [branches, setBranches] = useState<string[]>([])
  const [uploadHistory, setUploadHistory] = useState<UploadHistory>({})

  useEffect(() => {
    const loadData = async () => {
      try {
        const savedConfig = await get('github-uploader-config')
        if (savedConfig) {
          setConfigState(savedConfig)
        }
        
        const savedHistory = await get('github-upload-history')
        if (savedHistory) {
          setUploadHistory(savedHistory)
        }
      } catch (e) {
        console.error("Failed to load data from IndexedDB", e)
      }
    }
    loadData()
  }, [])

  const setConfig = async (newConfig: GitHubConfig) => {
    setConfigState(newConfig)
    try {
      await set('github-uploader-config', newConfig)
    } catch (e) {
      console.error("Failed to save config to IndexedDB", e)
    }
  }

  const recordUploads = async (count: number) => {
    if (count <= 0) return
    const date = new Date().toISOString().split('T')[0]
    setUploadHistory(prev => {
      const newHistory = { ...prev, [date]: (prev[date] || 0) + count }
      set('github-upload-history', newHistory).catch(e => console.error("Failed to save history", e))
      return newHistory
    })
  }

  useEffect(() => {
    if (!config.token) return
    let cancelled = false
    fetch('https://api.github.com/user', {
      headers: { Authorization: `Bearer ${config.token}` },
      cache: 'no-store'
    })
      .then(res => res.json())
      .then(data => {
        if (!cancelled) setUser(data)
      })
      .catch(console.error)
    return () => {
      cancelled = true
    }
  }, [config.token])

  const activeUser = config.token ? user : null

  const fetchRepositories = useCallback(() => {
    if (config.token && (config.username || activeUser?.login)) {
      const targetUser = (config.username || activeUser?.login || '').trim()
      if (targetUser) {
        fetch(`https://api.github.com/users/${targetUser}/repos?per_page=100&sort=updated`, {
          headers: { Authorization: `Bearer ${config.token}` },
          cache: 'no-store'
        })
          .then(res => res.json())
          .then(data => {
            if (Array.isArray(data)) setRepositories(data)
          })
          .catch(console.error)
      }
    }
  }, [config.token, config.username, activeUser?.login])

  useEffect(() => {
    fetchRepositories()
  }, [fetchRepositories])

  useEffect(() => {
    if (!config.token || !config.repo) return
    const owner = (config.username || activeUser?.login || '').trim()
    const repo = config.repo.trim()
    if (!owner || !repo) return
    let cancelled = false
    fetch(`https://api.github.com/repos/${owner}/${repo}/branches`, {
      headers: { Authorization: `Bearer ${config.token}` },
      cache: 'no-store'
    })
      .then(res => res.json())
      .then(data => {
        if (!cancelled && Array.isArray(data)) {
          setBranches(data.map((b: { name: string }) => b.name))
        }
      })
      .catch(console.error)
    return () => {
      cancelled = true
    }
  }, [config.token, config.repo, config.username, activeUser?.login])

  const activeRepositories =
    config.token && (config.username || activeUser?.login) ? repositories : []
  const activeBranches = config.token && config.repo ? branches : []
  const isConfigured = Boolean(config.token && config.repo && config.branch)

  return (
    <GithubContext.Provider
      value={{
        config,
        setConfig,
        user: activeUser,
        repositories: activeRepositories,
        branches: activeBranches,
        isConfigured,
        fetchRepositories,
        uploadHistory,
        recordUploads,
      }}
    >
      {children}
    </GithubContext.Provider>
  )
}

export function useGithub() {
  const context = useContext(GithubContext)
  if (!context) throw new Error("useGithub must be used within GithubProvider")
  return context
}
