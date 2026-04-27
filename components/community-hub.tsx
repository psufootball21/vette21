"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { useCommunity } from "@/hooks/use-community"
import { useSessionTracker } from "@/hooks/use-session-tracker"
import {
  Users,
  MessageSquare,
  Share2,
  ThumbsUp,
  TrendingUp,
  TrendingDown,
  Calendar,
  Target,
  DollarSign,
  Send,
  Trash2,
  Tag,
} from "lucide-react"

export default function CommunityHub() {
  const {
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
  } = useCommunity()

  const { sessions } = useSessionTracker()
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({})
  const [newPostTitle, setNewPostTitle] = useState("")
  const [newPostContent, setNewPostContent] = useState("")
  const [newPostCategory, setNewPostCategory] = useState<string>("general")
  const [newPostTags, setNewPostTags] = useState("")
  const [usernameInput, setUsernameInput] = useState("")
  const [filterCategory, setFilterCategory] = useState<string>("all")
  const [filterProfitability, setFilterProfitability] = useState<string>("all")

  const handleSetUsername = () => {
    if (usernameInput.trim()) {
      setUsername(usernameInput.trim())
      setUsernameInput("")
    }
  }

  const handleShareSession = (sessionId: string) => {
    const session = sessions.find((s) => s.id === sessionId)
    if (!session || !userProfile) return

    const handsPlayed = session.hands.length
    const correctDecisions = session.hands.filter((h) => h.result === "correct").length
    const accuracy = handsPlayed > 0 ? (correctDecisions / handsPlayed) * 100 : 0

    shareSession({
      username: userProfile.username,
      date: session.startTime,
      handsPlayed,
      accuracy,
      totalProfit: session.profit,
      gameRules: {
        numDecks: 6,
        dealerHitsSoft17: false,
        lateSurrenderAllowed: true,
        blackjackPays: "3:2",
      },
    })
  }

  const handleCreatePost = () => {
    if (!newPostTitle.trim() || !newPostContent.trim() || !userProfile) return

    createPost({
      username: userProfile.username,
      title: newPostTitle,
      content: newPostContent,
      category: newPostCategory as any,
      tags: newPostTags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    })

    setNewPostTitle("")
    setNewPostContent("")
    setNewPostTags("")
    setNewPostCategory("general")
  }

  const handleAddComment = (type: "session" | "post", id: string) => {
    const content = commentInputs[id]
    if (!content?.trim() || !userProfile) return

    addComment(type, id, content)
    setCommentInputs({ ...commentInputs, [id]: "" })
  }

  const filteredSessions = sharedSessions.filter((session) => {
    if (filterProfitability === "profit" && session.totalProfit <= 0) return false
    if (filterProfitability === "loss" && session.totalProfit >= 0) return false
    return true
  })

  const filteredPosts = forumPosts.filter((post) => {
    if (filterCategory === "all") return true
    return post.category === filterCategory
  })

  if (!userProfile) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-6 w-6" />
            Community Hub
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center space-y-4 py-8">
            <Users className="h-16 w-16 mx-auto text-muted-foreground" />
            <h3 className="text-xl font-semibold">Join the Community</h3>
            <p className="text-muted-foreground">
              Set a username to start sharing sessions and participating in discussions
            </p>
            <div className="max-w-sm mx-auto space-y-2">
              <Input
                placeholder="Choose a username"
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSetUsername()}
              />
              <Button onClick={handleSetUsername} className="w-full">
                Join Community
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-6 w-6" />
          Community Hub
          <Badge variant="secondary" className="ml-auto">
            {userProfile.username}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="sessions" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="sessions">
              <Share2 className="h-4 w-4 mr-2" />
              Shared Sessions
            </TabsTrigger>
            <TabsTrigger value="forum">
              <MessageSquare className="h-4 w-4 mr-2" />
              Forum
            </TabsTrigger>
            <TabsTrigger value="share">
              <Send className="h-4 w-4 mr-2" />
              Share Your Session
            </TabsTrigger>
          </TabsList>

          <TabsContent value="sessions" className="space-y-4">
            <div className="flex gap-2">
              <Select value={filterProfitability} onValueChange={setFilterProfitability}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Filter by result" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sessions</SelectItem>
                  <SelectItem value="profit">Profitable Only</SelectItem>
                  <SelectItem value="loss">Losses Only</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {filteredSessions.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Share2 className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>No shared sessions yet. Be the first to share!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredSessions.map((session) => (
                  <Card key={session.id}>
                    <CardContent className="pt-6 space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <Badge variant="secondary">{session.username}</Badge>
                            <span className="text-sm text-muted-foreground flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {new Date(session.date).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <Button variant="ghost" size="sm" onClick={() => likeSession(session.id)} className="gap-1">
                            <ThumbsUp className="h-4 w-4" />
                            {session.likes}
                          </Button>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="space-y-1">
                          <div className="text-sm text-muted-foreground flex items-center gap-1">
                            <Target className="h-3 w-3" />
                            Hands
                          </div>
                          <div className="text-2xl font-bold">{session.handsPlayed}</div>
                        </div>
                        <div className="space-y-1">
                          <div className="text-sm text-muted-foreground">Accuracy</div>
                          <div className="text-2xl font-bold">{session.accuracy.toFixed(1)}%</div>
                        </div>
                        <div className="space-y-1">
                          <div className="text-sm text-muted-foreground flex items-center gap-1">
                            <DollarSign className="h-3 w-3" />
                            Profit
                          </div>
                          <div
                            className={`text-2xl font-bold flex items-center gap-1 ${
                              session.totalProfit >= 0 ? "text-green-600" : "text-red-600"
                            }`}
                          >
                            {session.totalProfit >= 0 ? (
                              <TrendingUp className="h-5 w-5" />
                            ) : (
                              <TrendingDown className="h-5 w-5" />
                            )}
                            ${Math.abs(session.totalProfit)}
                          </div>
                        </div>
                        <div className="space-y-1">
                          <div className="text-sm text-muted-foreground">Rules</div>
                          <div className="text-xs space-y-0.5">
                            <div>{session.gameRules.numDecks} Decks</div>
                            <div>{session.gameRules.blackjackPays}</div>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MessageSquare className="h-4 w-4" />
                          <span>{session.comments.length} comments</span>
                        </div>
                        {session.comments.map((comment) => (
                          <div key={comment.id} className="bg-muted p-3 rounded-lg space-y-1">
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="text-xs">
                                {comment.username}
                              </Badge>
                              <span className="text-xs text-muted-foreground">
                                {new Date(comment.timestamp).toLocaleString()}
                              </span>
                            </div>
                            <p className="text-sm">{comment.content}</p>
                          </div>
                        ))}
                        <div className="flex gap-2">
                          <Input
                            placeholder="Add a comment..."
                            value={commentInputs[session.id] || ""}
                            onChange={(e) => setCommentInputs({ ...commentInputs, [session.id]: e.target.value })}
                            onKeyPress={(e) => e.key === "Enter" && handleAddComment("session", session.id)}
                          />
                          <Button onClick={() => handleAddComment("session", session.id)} size="sm">
                            <Send className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="forum" className="space-y-4">
            <div className="flex gap-2">
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="strategy">Strategy</SelectItem>
                  <SelectItem value="casino-reviews">Casino Reviews</SelectItem>
                  <SelectItem value="card-counting">Card Counting</SelectItem>
                  <SelectItem value="bankroll">Bankroll Management</SelectItem>
                  <SelectItem value="general">General Discussion</SelectItem>
                </SelectContent>
              </Select>

              <Dialog>
                <DialogTrigger asChild>
                  <Button className="ml-auto">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    New Post
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Create New Post</DialogTitle>
                    <DialogDescription>Share your thoughts with the community</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Title</Label>
                      <Input
                        placeholder="Post title"
                        value={newPostTitle}
                        onChange={(e) => setNewPostTitle(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Category</Label>
                      <Select value={newPostCategory} onValueChange={setNewPostCategory}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="strategy">Strategy</SelectItem>
                          <SelectItem value="casino-reviews">Casino Reviews</SelectItem>
                          <SelectItem value="card-counting">Card Counting</SelectItem>
                          <SelectItem value="bankroll">Bankroll Management</SelectItem>
                          <SelectItem value="general">General Discussion</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Content</Label>
                      <Textarea
                        placeholder="Share your thoughts..."
                        value={newPostContent}
                        onChange={(e) => setNewPostContent(e.target.value)}
                        rows={5}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Tags (comma-separated)</Label>
                      <Input
                        placeholder="hi-lo, basic strategy, etc."
                        value={newPostTags}
                        onChange={(e) => setNewPostTags(e.target.value)}
                      />
                    </div>
                    <Button onClick={handleCreatePost} className="w-full">
                      Create Post
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {filteredPosts.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <MessageSquare className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>No posts yet. Start a discussion!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredPosts.map((post) => (
                  <Card key={post.id}>
                    <CardContent className="pt-6 space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="space-y-2 flex-1">
                          <h3 className="text-lg font-semibold">{post.title}</h3>
                          <div className="flex items-center gap-2 flex-wrap">
                            <Badge variant="secondary">{post.username}</Badge>
                            <Badge variant="outline">{post.category.replace("-", " ")}</Badge>
                            <span className="text-sm text-muted-foreground flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {new Date(post.timestamp).toLocaleDateString()}
                            </span>
                          </div>
                          {post.tags.length > 0 && (
                            <div className="flex gap-1 flex-wrap">
                              {post.tags.map((tag, idx) => (
                                <Badge key={idx} variant="secondary" className="text-xs">
                                  <Tag className="h-3 w-3 mr-1" />
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm" onClick={() => likePost(post.id)} className="gap-1">
                            <ThumbsUp className="h-4 w-4" />
                            {post.likes}
                          </Button>
                          {post.username === userProfile.username && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => deletePost(post.id)}
                              className="text-red-600"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </div>

                      <p className="text-sm whitespace-pre-wrap">{post.content}</p>

                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MessageSquare className="h-4 w-4" />
                          <span>{post.comments.length} comments</span>
                        </div>
                        {post.comments.map((comment) => (
                          <div key={comment.id} className="bg-muted p-3 rounded-lg space-y-1">
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="text-xs">
                                {comment.username}
                              </Badge>
                              <span className="text-xs text-muted-foreground">
                                {new Date(comment.timestamp).toLocaleString()}
                              </span>
                            </div>
                            <p className="text-sm">{comment.content}</p>
                          </div>
                        ))}
                        <div className="flex gap-2">
                          <Input
                            placeholder="Add a comment..."
                            value={commentInputs[post.id] || ""}
                            onChange={(e) => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                            onKeyPress={(e) => e.key === "Enter" && handleAddComment("post", post.id)}
                          />
                          <Button onClick={() => handleAddComment("post", post.id)} size="sm">
                            <Send className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="share" className="space-y-4">
            {sessions.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Target className="h-12 w-12 mx-auto mb-2 opacity-50" />
                <p>No practice sessions yet. Complete some hands to share your progress!</p>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Share your practice sessions with the community to get feedback and help others learn
                </p>
                {sessions.map((session) => {
                  const handsPlayed = session.hands.length
                  const correctDecisions = session.hands.filter((h) => h.result === "correct").length
                  const accuracy = handsPlayed > 0 ? (correctDecisions / handsPlayed) * 100 : 0

                  return (
                    <Card key={session.id}>
                      <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                          <div className="space-y-1">
                            <div className="text-sm text-muted-foreground flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {new Date(session.startTime).toLocaleString()}
                            </div>
                            <div className="flex gap-4">
                              <span className="text-sm">
                                <strong>{handsPlayed}</strong> hands
                              </span>
                              <span className="text-sm">
                                <strong>{accuracy.toFixed(1)}%</strong> accuracy
                              </span>
                              <span className="text-sm">
                                <strong className={session.profit >= 0 ? "text-green-600" : "text-red-600"}>
                                  ${Math.abs(session.profit)}
                                </strong>{" "}
                                {session.profit >= 0 ? "profit" : "loss"}
                              </span>
                            </div>
                          </div>
                          <Button onClick={() => handleShareSession(session.id)} size="sm">
                            <Share2 className="h-4 w-4 mr-2" />
                            Share
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
