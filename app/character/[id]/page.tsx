"use client"

import { useState, useEffect,use } from "react"
import { ArrowLeft, Volume2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"
import StrokeOrderAnimation from "@/components/stroke-order-animation"

interface CharacterData {
  character: string
  pinyin: string
  tone: number
  strokes: number
  radical: string
  meanings: string[]
  examples: Array<{
    word: string
    pinyin: string
    meaning: string
  }>
}

export default function CharacterDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [characterData, setCharacterData] = useState<CharacterData | null>(null)

  useEffect(() => {
    const mockData: CharacterData = {
      character: decodeURIComponent(id),
      pinyin: "ài",
      tone: 4,
      strokes: 13,
      radical: "爫",
      meanings: ["爱情", "喜爱", "爱护", "珍惜"],
      examples: [
        { word: "爱情", pinyin: "ài qíng", meaning: "love, romance" },
        { word: "爱好", pinyin: "ài hào", meaning: "hobby, interest" },
        { word: "爱护", pinyin: "ài hù", meaning: "to cherish, to take care of" },
        { word: "可爱", pinyin: "kě ài", meaning: "cute, lovely" },
      ],
    }
    setCharacterData(mockData)
  }, [id])

  const playPronunciation = () => {
    console.log(`Playing pronunciation: ${characterData?.pinyin}`)
  }

  if (!characterData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">加载中...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                返回首页
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">汉</span>
              </div>
              <h1 className="text-xl font-bold text-foreground">汉字详情</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Character Display and Stroke Order */}
          <div className="space-y-6">
            {/* Character Display */}
            <Card className="border-border bg-card">
              <CardHeader className="text-center pb-4">
                <div className="text-8xl font-bold text-foreground mb-4 font-serif">{characterData.character}</div>
                <div className="flex items-center justify-center gap-4">
                  <div className="text-2xl text-primary font-semibold">{characterData.pinyin}</div>
                  <Button variant="outline" size="sm" onClick={playPronunciation} className="gap-2 bg-transparent">
                    <Volume2 className="w-4 h-4" />
                    发音
                  </Button>
                </div>
                <div className="flex items-center justify-center gap-6 mt-4 text-sm text-muted-foreground">
                  <div>笔画: {characterData.strokes}</div>
                  <div>部首: {characterData.radical}</div>
                  <div>声调: {characterData.tone}</div>
                </div>
              </CardHeader>
            </Card>

            {/* Stroke Order Animation */}
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle>笔顺演示</CardTitle>
                <CardDescription>观看正确的笔顺书写方法，支持动画播放和书写练习</CardDescription>
              </CardHeader>
              <CardContent>
                <StrokeOrderAnimation character={characterData.character} />
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Meanings and Examples */}
          <div className="space-y-6">
            {/* Meanings */}
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle>字义释义</CardTitle>
                <CardDescription>该汉字的主要含义和用法</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {characterData.meanings.map((meaning, index) => (
                    <Badge key={index} variant="secondary" className="text-sm">
                      {meaning}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Usage Examples */}
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle>词汇示例</CardTitle>
                <CardDescription>包含该汉字的常用词汇和短语</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {characterData.examples.map((example, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center gap-3">
                        <span className="text-lg font-semibold text-foreground">{example.word}</span>
                        <span className="text-primary font-medium">{example.pinyin}</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => console.log(`Playing: ${example.word}`)}
                          className="p-1 h-auto"
                        >
                          <Volume2 className="w-3 h-3" />
                        </Button>
                      </div>
                      <p className="text-muted-foreground text-sm">{example.meaning}</p>
                      {index < characterData.examples.length - 1 && <Separator className="mt-4" />}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Additional Information */}
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle>汉字信息</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">部首:</span>
                    <span className="ml-2 font-medium">{characterData.radical}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">笔画数:</span>
                    <span className="ml-2 font-medium">{characterData.strokes}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">拼音:</span>
                    <span className="ml-2 font-medium">{characterData.pinyin}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">声调:</span>
                    <span className="ml-2 font-medium">第{characterData.tone}声</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
