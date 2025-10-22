"use client"

import type React from "react"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { X, Plus } from "lucide-react"

interface SetInputProps {
  label: string
  set: Set<string>
  onChange: (set: Set<string>) => void
  color: "primary" | "accent"
}

export function SetInput({ label, set, onChange, color }: SetInputProps) {
  const [inputValue, setInputValue] = useState("")

  const handleAdd = () => {
    if (inputValue.trim() && !set.has(inputValue.trim())) {
      const newSet = new Set(set)
      newSet.add(inputValue.trim())
      onChange(newSet)
      setInputValue("")
    }
  }

  const handleRemove = (value: string) => {
    const newSet = new Set(set)
    newSet.delete(value)
    onChange(newSet)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAdd()
    }
  }

  const colorClasses = {
    primary: "bg-primary text-primary-foreground hover:bg-primary/90",
    accent: "bg-accent text-accent-foreground hover:bg-accent/90",
  }

  return (
    <div className="space-y-3">
      <label className="text-sm font-semibold text-foreground">{label}</label>
      <div className="flex gap-2">
        <Input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Agregar elemento..."
          className="flex-1"
        />
        <Button onClick={handleAdd} size="icon" className={colorClasses[color]}>
          <Plus className="h-4 w-4" />
        </Button>
      </div>
      <div className="flex flex-wrap gap-2 min-h-[2.5rem]">
        {Array.from(set).map((value) => (
          <Badge key={value} variant="secondary" className="text-sm px-3 py-1 gap-1">
            {value}
            <button onClick={() => handleRemove(value)} className="ml-1 hover:text-destructive transition-colors">
              <X className="h-3 w-3" />
            </button>
          </Badge>
        ))}
        {set.size === 0 && <span className="text-sm text-muted-foreground italic">Conjunto vacío ∅</span>}
      </div>
    </div>
  )
}
