"use client"

import { useState } from "react"
import { Search, BookOpen, Zap, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useRouter } from "next/navigation"

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [suggestions, setSuggestions] = useState<string[]>([])
  const router = useRouter()

  // Mock search suggestions
  const handleSearch = (query: string) => {
    setSearchQuery(query)
    if (query.length > 0) {
      // Mock suggestions - in real app, this would be an API call
      const mockSuggestions = ["汉", "字", "学", "习", "中", "文", "语", "言"]
      setSuggestions(mockSuggestions.filter((char) => char.includes(query)).slice(0, 5))
    } else {
      setSuggestions([])
    }
  }

  const handleSuggestionClick = (suggestion: string) => {
    setSearchQuery(suggestion)
    setSuggestions([])
    router.push(`/character/${encodeURIComponent(suggestion)}`)
  }

  const handleSearchSubmit = () => {
    if (searchQuery.trim()) {
      router.push(`/character/${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">汉</span>
              </div>
              <h1 className="text-xl font-bold text-foreground">汉字查询</h1>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                首页
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                字典
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                笔顺
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                关于
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">探索汉字之美</h2>
          <p className="text-xl text-muted-foreground mb-12 text-pretty max-w-2xl mx-auto">
            学习汉字笔顺，了解字义释义，感受中华文字的深厚底蕴
          </p>

          {/* Search Section */}
          <div className="relative max-w-2xl mx-auto mb-16">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Input
                  type="text"
                  placeholder="输入汉字或拼音进行查询..."
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearchSubmit()}
                  className="text-lg py-6 pr-12 bg-card border-border focus:ring-primary"
                />
                <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              </div>
              <Button size="lg" className="px-8 py-6 bg-primary hover:bg-primary/90" onClick={handleSearchSubmit}>
                查询
              </Button>
            </div>

            {/* Search Suggestions */}
            {suggestions.length > 0 && (
              <Card className="absolute top-full left-0 right-0 mt-2 z-10 bg-card border-border">
                <CardContent className="p-2">
                  {suggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="w-full text-left px-4 py-3 hover:bg-accent hover:text-accent-foreground rounded-md transition-colors"
                    >
                      <span className="text-2xl font-bold mr-3">{suggestion}</span>
                      <span className="text-muted-foreground">汉字</span>
                    </button>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>

          {/* Popular Characters */}
          <div className="mb-16">
            <h3 className="text-lg font-semibold text-foreground mb-4">热门汉字</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {["爱", "学", "中", "国", "人", "大", "小", "好"].map((char) => (
                <button
                  key={char}
                  onClick={() => handleSuggestionClick(char)}
                  className="w-16 h-16 bg-card hover:bg-accent border border-border rounded-lg flex items-center justify-center text-2xl font-bold transition-colors hover:text-accent-foreground"
                >
                  {char}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-card/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-foreground mb-4">功能特色</h3>
            <p className="text-lg text-muted-foreground">全面的汉字学习工具，助您深入了解中华文字</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border bg-card hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl">笔顺动画</CardTitle>
                <CardDescription>生动的笔顺演示，帮助您掌握正确的汉字书写方法</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border bg-card hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl">详细释义</CardTitle>
                <CardDescription>全面的字义解释和用法示例，深入理解汉字含义</CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border bg-card hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl">学习社区</CardTitle>
                <CardDescription>与其他学习者交流心得，共同进步学习汉字</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-border bg-card/50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">汉</span>
              </div>
              <span className="font-semibold text-foreground">汉字查询</span>
            </div>
            <p className="text-muted-foreground">传承中华文字之美，让汉字学习更简单</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
