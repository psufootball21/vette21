"use client"

import { useState, useEffect } from "react"
import type { SharedSession, ForumPost, UserProfile } from "@/types/community"

export function useCommunity() {
  const [sharedSessions, setSharedSessions] = useState<SharedSession[]>([])
  const [forumPosts, setForumPosts] = useState<ForumPost[]>([])
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null)

  useEffect(() => {
    // Load from localStorage
    const savedSessions = localStorage.getItem("community_sessions")
    const savedPosts = localStorage.getItem("community_posts")
    const savedProfile = localStorage.getItem("user_profile")

    if (savedSessions) {
      setSharedSessions(JSON.parse(savedSessions))
    }
    if (savedPosts) {
      setForumPosts(JSON.parse(savedPosts))
    }
    if (savedProfile) {
      setUserProfile(JSON.parse(savedProfile))
    }
  }, [])

  const saveToStorage = (sessions: SharedSession[], posts: ForumPost[]) => {
    localStorage.setItem("community_sessions", JSON.stringify(sessions))
    localStorage.setItem("community_posts", JSON.stringify(posts))
  }

  const shareSession = (session: Omit<SharedSession, "id" | "likes" | "comments">) => {
    const newSession: SharedSession = {
      ...session,
      id: Date.now().toString(),
      likes: 0,
      comments: [],
    }
    const updated = [newSession, ...sharedSessions]
    setSharedSessions(updated)
    saveToStorage(updated, forumPosts)
    return newSession
  }

  const createPost = (post: Omit<ForumPost, "id" | "likes" | "comments" | "timestamp">) => {
    const newPost: ForumPost = {
      ...post,
      id: Date.now().toString(),
      likes: 0,
      comments: [],
      timestamp: new Date().toISOString(),
    }
    const updated = [newPost, ...forumPosts]
    setForumPosts(updated)
    saveToStorage(sharedSessions, updated)
    return newPost
  }

  const likeSession = (sessionId: string) => {
    const updated = sharedSessions.map((s) => (s.id === sessionId ? { ...s, likes: s.likes + 1 } : s))
    setSharedSessions(updated)
    saveToStorage(updated, forumPosts)
  }

  const likePost = (postId: string) => {
    const updated = forumPosts.map((p) => (p.id === postId ? { ...p, likes: p.likes + 1 } : p))
    setForumPosts(updated)
    saveToStorage(sharedSessions, updated)
  }

  const addComment = (type: "session" | "post", id: string, content: string) => {
    const comment = {
      id: Date.now().toString(),
      username: userProfile?.username || "Anonymous",
      content,
      timestamp: new Date().toISOString(),
    }

    if (type === "session") {
      const updated = sharedSessions.map((s) => (s.id === id ? { ...s, comments: [...s.comments, comment] } : s))
      setSharedSessions(updated)
      saveToStorage(updated, forumPosts)
    } else {
      const updated = forumPosts.map((p) => (p.id === id ? { ...p, comments: [...p.comments, comment] } : p))
      setForumPosts(updated)
      saveToStorage(sharedSessions, updated)
    }
  }

  const deletePost = (postId: string) => {
    const updated = forumPosts.filter((p) => p.id !== postId)
    setForumPosts(updated)
    saveToStorage(sharedSessions, updated)
  }

  const setUsername = (username: string) => {
    const profile: UserProfile = {
      username,
      joinDate: new Date().toISOString(),
      totalPosts: 0,
      totalSharedSessions: 0,
    }
    setUserProfile(profile)
    localStorage.setItem("user_profile", JSON.stringify(profile))
  }

  return {
    sharedSessions,
    forumPosts,
    userProfile,
    shareSession,
    createPost,
    likeSession,
    likePost,
    addComment,
    deletePost,
    setUsername,
  }
}
