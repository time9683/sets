"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface SetOperationsProps {
  operations: {
    union: Set<string>
    intersection: Set<string>
    differenceAB: Set<string>
    differenceBA: Set<string>
    symmetricDifference: Set<string>
  }
  selectedOperation: string
  onOperationChange: (operation: string) => void
}

export function SetOperations({ operations, selectedOperation, onOperationChange }: SetOperationsProps) {
  const operationsList = [
    { id: "union", label: "Unión (A ∪ B)", set: operations.union },
    { id: "intersection", label: "Intersección (A ∩ B)", set: operations.intersection },
    { id: "differenceAB", label: "Diferencia (A \\ B)", set: operations.differenceAB },
    { id: "differenceBA", label: "Diferencia (B \\ A)", set: operations.differenceBA },
    { id: "symmetricDifference", label: "Diferencia Simétrica (A △ B)", set: operations.symmetricDifference },
  ]

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-foreground">Operaciones de Conjuntos</h3>
      <div className="space-y-2">
        {operationsList.map((op) => (
          <Button
            key={op.id}
            variant={selectedOperation === op.id ? "default" : "outline"}
            className="w-full justify-between text-left h-auto py-3"
            onClick={() => onOperationChange(op.id)}
          >
            <span className="font-medium">{op.label}</span>
            <Badge variant="secondary" className="ml-2">
              {op.set.size}
            </Badge>
          </Button>
        ))}
      </div>

      <div className="p-4 bg-muted rounded-lg space-y-2">
        <div className="text-sm font-semibold text-foreground">Resultado:</div>
        <div className="flex flex-wrap gap-2">
          {Array.from(operationsList.find((op) => op.id === selectedOperation)?.set || []).map((value) => (
            <Badge key={value} variant="default">
              {value}
            </Badge>
          ))}
          {(operationsList.find((op) => op.id === selectedOperation)?.set.size || 0) === 0 && (
            <span className="text-sm text-muted-foreground italic">Conjunto vacío ∅</span>
          )}
        </div>
      </div>
    </div>
  )
}
