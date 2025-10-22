"use client"

import { useState, useMemo } from "react"
import { SetInput } from "@/components/set-input"
import { VennDiagram } from "@/components/venn-diagram"
import { SetOperations } from "@/components/set-operations"
import { SetRelationships } from "@/components/set-relationships"
import { Card } from "@/components/ui/card"

export default function SetsApp() {
  const [setA, setSetA] = useState<Set<string>>(new Set(["1", "2", "3", "4"]))
  const [setB, setSetB] = useState<Set<string>>(new Set(["3", "4", "5", "6"]))
  const [selectedOperation, setSelectedOperation] = useState<string>("union")

  const operations = useMemo(() => {
    const union = new Set([...setA, ...setB])
    const intersection = new Set([...setA].filter((x) => setB.has(x)))
    const differenceAB = new Set([...setA].filter((x) => !setB.has(x)))
    const differenceBA = new Set([...setB].filter((x) => !setA.has(x)))
    const symmetricDifference = new Set([
      ...[...setA].filter((x) => !setB.has(x)),
      ...[...setB].filter((x) => !setA.has(x)),
    ])

    return {
      union,
      intersection,
      differenceAB,
      differenceBA,
      symmetricDifference,
    }
  }, [setA, setB])

  const relationships = useMemo(() => {
    const hasCommonElements = operations.intersection.size > 0
    const aIsSubsetOfB = [...setA].every((x) => setB.has(x))
    const bIsSubsetOfA = [...setB].every((x) => setA.has(x))
    const areEqual = aIsSubsetOfB && bIsSubsetOfA
    const areDisjoint = operations.intersection.size === 0

    return {
      hasCommonElements,
      aIsSubsetOfB,
      bIsSubsetOfA,
      areEqual,
      areDisjoint,
    }
  }, [setA, setB, operations.intersection])

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <header className="text-center space-y-2">
          <h1 className="text-4xl md:text-5xl font-bold text-balance text-foreground">
            Visualizador de Teoría de Conjuntos
          </h1>
          <p className="text-lg text-muted-foreground text-pretty">
            Explora operaciones y relaciones entre conjuntos con diagramas de Venn interactivos para Katherine
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-6 space-y-6">
            <div className="space-y-4">
              <SetInput label="Conjunto A" set={setA} onChange={setSetA} color="primary" />
              <SetInput label="Conjunto B" set={setB} onChange={setSetB} color="accent" />
            </div>

            <SetOperations
              operations={operations}
              selectedOperation={selectedOperation}
              onOperationChange={setSelectedOperation}
            />
          </Card>

          <Card className="p-6 space-y-6">
            <VennDiagram setA={setA} setB={setB} operation={selectedOperation} operations={operations} />
          </Card>
        </div>

        <SetRelationships relationships={relationships} setA={setA} setB={setB} />
      </div>
    </div>
  )
}
