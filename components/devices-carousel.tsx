"use client"

import type React from "react"

import { Tv, Smartphone, MonitorPlay, Gamepad2, Laptop, Tablet } from "lucide-react"
import { Card } from "@/components/ui/card"
import { useRef, useState, useEffect } from "react"

const devices = [
  {
    name: "Smart TV",
    icon: Tv,
  },
  {
    name: "Celular",
    icon: Smartphone,
  },
  {
    name: "Tablet",
    icon: Tablet,
  },
  {
    name: "TV Box",
    icon: MonitorPlay,
  },
  {
    name: "Console",
    icon: Gamepad2,
  },
  {
    name: "Laptop",
    icon: Laptop,
  },
]

export function DevicesCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)

  const duplicatedDevices = [...devices, ...devices, ...devices]

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setStartX(e.pageX - (scrollRef.current?.offsetLeft || 0))
    setScrollLeft(scrollRef.current?.scrollLeft || 0)
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return
    e.preventDefault()
    const x = e.pageX - (scrollRef.current?.offsetLeft || 0)
    const walk = (x - startX) * 2
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = scrollLeft - walk
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleMouseLeave = () => {
    setIsDragging(false)
  }

  useEffect(() => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    const handleScroll = () => {
      const maxScroll = scrollContainer.scrollWidth / 3
      const currentScroll = scrollContainer.scrollLeft

      if (currentScroll >= maxScroll * 2) {
        scrollContainer.scrollLeft = maxScroll
      } else if (currentScroll <= 0) {
        scrollContainer.scrollLeft = maxScroll
      }
    }

    scrollContainer.addEventListener("scroll", handleScroll)
    // Iniciar no meio para permitir scroll em ambas direções
    scrollContainer.scrollLeft = scrollContainer.scrollWidth / 3

    return () => scrollContainer.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section className="px-4 py-12 md:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 md:mb-12 text-center">
          <h2 className="mb-2 md:mb-3 text-balance text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-foreground">
            Dispositivos Compatíveis
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-sm md:text-base text-muted-foreground">
            Assista onde e quando quiser
          </p>
        </div>

        <div
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          className="flex gap-4 md:gap-6 overflow-x-auto scrollbar-hide cursor-grab active:cursor-grabbing select-none"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {duplicatedDevices.map((device, index) => {
            const Icon = device.icon
            return (
              <Card
                key={`${device.name}-${index}`}
                className="group flex min-w-[120px] md:min-w-[140px] flex-col items-center justify-center border-2 border-border bg-card/50 p-4 md:p-6 transition-all hover:scale-105 hover:border-primary hover:bg-card hover:shadow-xl hover:shadow-primary/10"
              >
                <div className="mb-2 md:mb-3 rounded-lg bg-primary/10 p-2 md:p-3 transition-colors group-hover:bg-primary/20">
                  <Icon className="h-5 w-5 md:h-6 md:w-6 text-primary transition-transform group-hover:scale-110" />
                </div>
                <h3 className="text-center text-xs md:text-sm font-semibold text-card-foreground">{device.name}</h3>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
