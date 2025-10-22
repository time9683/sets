"use client"

import { Card } from "@/components/ui/card"
import { CheckCircle2, XCircle, Info } from "lucide-react"

interface SetRelationshipsProps {
  relationships: {
    hasCommonElements: boolean
    aIsSubsetOfB: boolean
    bIsSubsetOfA: boolean
    areEqual: boolean
    areDisjoint: boolean
  }
  setA: Set<string>
  setB: Set<string>
}

export function SetRelationships({ relationships, setA, setB }: SetRelationshipsProps) {
  const relationshipsList = [
    {
      label: "Los conjuntos tienen elementos en común",
      value: relationships.hasCommonElements,
      description: "A ∩ B ≠ ∅",
    },
    {
      label: "Los conjuntos son disjuntos",
      value: relationships.areDisjoint,
      description: "A ∩ B = ∅",
    },
    {
      label: "El conjunto A es subconjunto de B",
      value: relationships.aIsSubsetOfB && !relationships.areEqual,
      description: "A ⊆ B",
    },
    {
      label: "El conjunto B es subconjunto de A",
      value: relationships.bIsSubsetOfA && !relationships.areEqual,
      description: "B ⊆ A",
    },
    {
      label: "Los conjuntos son iguales",
      value: relationships.areEqual,
      description: "A = B",
    },
  ]

  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Info className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Relaciones entre Conjuntos</h3>
        </div>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {relationshipsList.map((rel, index) => (
            <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
              {rel.value ? (
                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              ) : (
                <XCircle className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
              )}
              <div className="space-y-1">
                <div className="text-sm font-medium text-foreground leading-tight">{rel.label}</div>
                <div className="text-xs text-muted-foreground font-mono">{rel.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}
