"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Play, Pause, RotateCcw, Minus, Plus } from "lucide-react"

interface StrokeOrderAnimationProps {
  character: string
}

export default function StrokeOrderAnimation({ character }: StrokeOrderAnimationProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const writerRef = useRef<any>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [speed, setSpeed] = useState(1)
  const [showOutline, setShowOutline] = useState(true)
  const [currentStroke, setCurrentStroke] = useState(0)
  const [totalStrokes, setTotalStrokes] = useState(0)

  useEffect(() => {
    const loadHanziWriter = async () => {
      if (typeof window !== "undefined" && !window.HanziWriter) {
        const cdnUrls = [
          "https://cdn.jsdelivr.net/npm/hanzi-writer@3.7.2/dist/hanzi-writer.min.js",
          "https://unpkg.com/hanzi-writer@3.7.2/dist/hanzi-writer.min.js",
          "https://cdnjs.cloudflare.com/ajax/libs/hanzi-writer/3.7.2/hanzi-writer.min.js",
        ]

        for (const url of cdnUrls) {
          try {
            console.log("[v0] Attempting to load Hanzi Writer from:", url)
            await loadScriptFromUrl(url)
            console.log("[v0] Successfully loaded Hanzi Writer from:", url)
            return
          } catch (error) {
            console.log("[v0] Failed to load from:", url, error)
            continue
          }
        }

        throw new Error("All CDN sources failed to load")
      }
    }

    const loadScriptFromUrl = (url: string): Promise<void> => {
      return new Promise((resolve, reject) => {
        const script = document.createElement("script")
        script.src = url
        script.async = true

        const timeout = setTimeout(() => {
          reject(new Error("Script loading timeout"))
        }, 15000) // 增加超时时间到15秒

        script.onload = () => {
          clearTimeout(timeout)
          resolve()
        }

        script.onerror = () => {
          clearTimeout(timeout)
          reject(new Error("Script loading failed"))
        }

        document.head.appendChild(script)
      })
    }

    const initializeWriter = () => {
      if (containerRef.current && window.HanziWriter) {
        console.log("[v0] Initializing Hanzi Writer for character:", character)

        try {
          if (writerRef.current) {
            writerRef.current = null
          }

          containerRef.current.innerHTML = ""

          writerRef.current = window.HanziWriter.create(containerRef.current, character, {
            width: 200,
            height: 200,
            padding: 20,
            strokeAnimationSpeed: speed,
            delayBetweenStrokes: 800 / speed,
            strokeColor: "#059669",
            radicalColor: "#10b981",
            outlineColor: "#d1d5db",
            showOutline: showOutline,
            showCharacter: false,
            onLoadCharDataSuccess: (data: any) => {
              console.log("[v0] Character data loaded successfully:", data)
              if (data && data.strokes && Array.isArray(data.strokes)) {
                setTotalStrokes(data.strokes.length)
                setIsLoaded(true)
                setLoadError(null)
              } else {
                console.error("[v0] Invalid character data structure:", data)
                setLoadError("字符数据格式无效")
              }
            },
            onLoadCharDataError: (error: any) => {
              console.error("[v0] Failed to load character data:", error)
              if (error && error.status === 404) {
                setLoadError(`字符 "${character}" 的笔顺数据不存在`)
              } else {
                setLoadError("无法加载汉字数据，请检查网络连接")
              }
            },
          })

          setTimeout(() => {
            if (!isLoaded && !loadError) {
              console.log("[v0] Character loading timeout, checking status...")
              setLoadError("字符数据加载超时")
            }
          }, 5000)
        } catch (error) {
          console.error("[v0] Error creating Hanzi Writer:", error)
          setLoadError("创建笔顺组件时出错")
        }
      }
    }

    setIsLoaded(false)
    setLoadError(null)
    setCurrentStroke(0)
    setTotalStrokes(0)

    loadHanziWriter()
      .then(() => {
        initializeWriter()
      })
      .catch((error) => {
        console.error("[v0] Failed to load Hanzi Writer library:", error)
        setLoadError("无法加载笔顺库，请检查网络连接")
      })

    return () => {
      if (writerRef.current) {
        writerRef.current = null
      }
    }
  }, [character, speed, showOutline])

  const handlePlayPause = () => {
    if (!writerRef.current || !isLoaded) return

    if (isPlaying) {
      writerRef.current.pauseAnimation()
      setIsPlaying(false)
    } else {
      writerRef.current.animateCharacter({
        onComplete: () => {
          setIsPlaying(false)
          setCurrentStroke(totalStrokes)
        },
      })
      setIsPlaying(true)
      setCurrentStroke(0)
    }
  }

  const handleReset = () => {
    if (!writerRef.current || !isLoaded) return

    writerRef.current.hideCharacter()
    setIsPlaying(false)
    setCurrentStroke(0)
  }

  const handleQuiz = () => {
    if (!writerRef.current || !isLoaded) return

    writerRef.current.quiz({
      onCorrectStroke: (data: any) => {
        setCurrentStroke(data.strokeNum + 1)
      },
      onComplete: () => {
        console.log("Quiz completed!")
      },
      showHintAfterMisses: 3,
    })
  }

  const adjustSpeed = (delta: number) => {
    const newSpeed = Math.max(0.5, Math.min(3, speed + delta))
    setSpeed(newSpeed)
  }

  return (
    <div className="space-y-6">
      <div className="bg-muted/30 rounded-lg p-8 flex items-center justify-center relative">
        <div ref={containerRef} className="relative" style={{ width: "200px", height: "200px" }} />

        {!isLoaded && !loadError && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-muted-foreground">加载中...</div>
          </div>
        )}

        {loadError && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <div className="text-sm">{loadError}</div>
              <div className="text-xs mt-2">字符: {character}</div>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-4">
        {/* 主要控制按钮 */}
        <div className="flex items-center justify-center gap-3">
          <Button onClick={handlePlayPause} disabled={!isLoaded} className="flex items-center gap-2">
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isPlaying ? "暂停" : "播放"}
          </Button>

          <Button
            onClick={handleReset}
            disabled={!isLoaded}
            variant="outline"
            className="flex items-center gap-2 bg-transparent"
          >
            <RotateCcw className="w-4 h-4" />
            重置
          </Button>

          <Button onClick={handleQuiz} disabled={!isLoaded} variant="secondary">
            练习书写
          </Button>
        </div>

        {/* 速度控制 */}
        <div className="flex items-center justify-center gap-3">
          <span className="text-sm text-muted-foreground">速度:</span>
          <Button onClick={() => adjustSpeed(-0.5)} disabled={!isLoaded || speed <= 0.5} variant="outline" size="sm">
            <Minus className="w-3 h-3" />
          </Button>
          <span className="text-sm font-medium min-w-[3rem] text-center">{speed}x</span>
          <Button onClick={() => adjustSpeed(0.5)} disabled={!isLoaded || speed >= 3} variant="outline" size="sm">
            <Plus className="w-3 h-3" />
          </Button>
        </div>

        {/* 显示选项 */}
        <div className="flex items-center justify-center gap-4">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={showOutline}
              onChange={(e) => {
                setShowOutline(e.target.checked)
                if (writerRef.current) {
                  if (e.target.checked) {
                    writerRef.current.showOutline()
                  } else {
                    writerRef.current.hideOutline()
                  }
                }
              }}
              disabled={!isLoaded}
              className="rounded"
            />
            显示轮廓
          </label>
        </div>

        {/* 进度显示 */}
        {isLoaded && totalStrokes > 0 && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">笔画进度</span>
              <span className="text-foreground font-medium">
                {currentStroke}/{totalStrokes}
              </span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div
                className="bg-primary h-2 rounded-full transition-all duration-300 ease-out"
                style={{
                  width: `${totalStrokes > 0 ? (currentStroke / totalStrokes) * 100 : 0}%`,
                }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

declare global {
  interface Window {
    HanziWriter: any
  }
}
