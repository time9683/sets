"use client"

import { useMemo } from "react"

interface VennDiagramProps {
  setA: Set<string>
  setB: Set<string>
  operation: string
  operations: {
    union: Set<string>
    intersection: Set<string>
    differenceAB: Set<string>
    differenceBA: Set<string>
    symmetricDifference: Set<string>
  }
}

export function VennDiagram({ setA, setB, operation, operations }: VennDiagramProps) {
  const relationship = useMemo(() => {
    const hasIntersection = operations.intersection.size > 0
    const aIsSubsetOfB = setA.size > 0 && operations.differenceAB.size === 0
    const bIsSubsetOfA = setB.size > 0 && operations.differenceBA.size === 0

    if (aIsSubsetOfB) return "a-subset-b"
    if (bIsSubsetOfA) return "b-subset-a"
    if (!hasIntersection && setA.size > 0 && setB.size > 0) return "disjoint"
    return "overlapping"
  }, [setA, setB, operations])

  const circlePositions = useMemo(() => {
    switch (relationship) {
      case "disjoint":
        return {
          aX: 120,
          aY: 150,
          aR: 80,
          bX: 280,
          bY: 150,
          bR: 80,
          labelAX: 80,
          labelBX: 320,
          leftElemX: 80,
          rightElemX: 280,
          interElemX: 200,
        }
      case "a-subset-b":
        return {
          aX: 200,
          aY: 150,
          aR: 60,
          bX: 200,
          bY: 150,
          bR: 100,
          labelAX: 200,
          labelBX: 280,
          leftElemX: 200,
          rightElemX: 270,
          interElemX: 200,
        }
      case "b-subset-a":
        return {
          aX: 200,
          aY: 150,
          aR: 100,
          bX: 200,
          bY: 150,
          bR: 60,
          labelAX: 120,
          labelBX: 200,
          leftElemX: 130,
          rightElemX: 200,
          interElemX: 200,
        }
      default:
        return {
          aX: 140,
          aY: 150,
          aR: 100,
          bX: 260,
          bY: 150,
          bR: 100,
          labelAX: 100,
          labelBX: 300,
          leftElemX: 90,
          rightElemX: 280,
          interElemX: 200,
        }
    }
  }, [relationship])

  const leftOnlyElements = Array.from(operations.differenceAB)
  const intersectionElements = Array.from(operations.intersection)
  const rightOnlyElements = Array.from(operations.differenceBA)

  const renderHighlights = () => {
    const { aX, aY, aR, bX, bY, bR } = circlePositions

    if (relationship === "disjoint") {
      // For disjoint sets, highlight circles independently
      return (
        <>
          {(operation === "union" || operation === "differenceAB" || operation === "symmetricDifference") && (
            <circle cx={aX} cy={aY} r={aR} fill="hsl(var(--primary))" fillOpacity="0.3" />
          )}
          {(operation === "union" || operation === "differenceBA" || operation === "symmetricDifference") && (
            <circle cx={bX} cy={bY} r={bR} fill="hsl(var(--accent))" fillOpacity="0.3" />
          )}
        </>
      )
    }

    if (relationship === "a-subset-b") {
      // A is inside B
      return (
        <>
          {operation === "union" && <circle cx={bX} cy={bY} r={bR} fill="hsl(var(--primary))" fillOpacity="0.3" />}
          {operation === "intersection" && (
            <circle cx={aX} cy={aY} r={aR} fill="hsl(var(--primary))" fillOpacity="0.3" />
          )}
          {operation === "differenceBA" && (
            <>
              <circle cx={bX} cy={bY} r={bR} fill="hsl(var(--accent))" fillOpacity="0.3" />
              <circle cx={aX} cy={aY} r={aR} fill="hsl(var(--background))" fillOpacity="1" />
            </>
          )}
          {operation === "symmetricDifference" && (
            <>
              <circle cx={bX} cy={bY} r={bR} fill="hsl(var(--accent))" fillOpacity="0.3" />
              <circle cx={aX} cy={aY} r={aR} fill="hsl(var(--background))" fillOpacity="1" />
            </>
          )}
        </>
      )
    }

    if (relationship === "b-subset-a") {
      // B is inside A
      return (
        <>
          {operation === "union" && <circle cx={aX} cy={aY} r={aR} fill="hsl(var(--primary))" fillOpacity="0.3" />}
          {operation === "intersection" && (
            <circle cx={bX} cy={bY} r={bR} fill="hsl(var(--accent))" fillOpacity="0.3" />
          )}
          {operation === "differenceAB" && (
            <>
              <circle cx={aX} cy={aY} r={aR} fill="hsl(var(--primary))" fillOpacity="0.3" />
              <circle cx={bX} cy={bY} r={bR} fill="hsl(var(--background))" fillOpacity="1" />
            </>
          )}
          {operation === "symmetricDifference" && (
            <>
              <circle cx={aX} cy={aY} r={aR} fill="hsl(var(--primary))" fillOpacity="0.3" />
              <circle cx={bX} cy={bY} r={bR} fill="hsl(var(--background))" fillOpacity="1" />
            </>
          )}
        </>
      )
    }

    // Overlapping circles - use masks for precise regions
    return (
      <>
        <defs>
          <clipPath id="clipA">
            <circle cx={aX} cy={aY} r={aR} />
          </clipPath>
          <clipPath id="clipB">
            <circle cx={bX} cy={bY} r={bR} />
          </clipPath>

          {/* Masks for "not" operations */}
          <mask id="maskNotB">
            <rect x="0" y="0" width="400" height="300" fill="white" />
            <circle cx={bX} cy={bY} r={bR} fill="black" />
          </mask>
          <mask id="maskNotA">
            <rect x="0" y="0" width="400" height="300" fill="white" />
            <circle cx={aX} cy={aY} r={aR} fill="black" />
          </mask>
        </defs>

        {/* Union: both circles */}
        {operation === "union" && (
          <>
            <circle cx={aX} cy={aY} r={aR} fill="hsl(var(--primary))" fillOpacity="0.3" />
            <circle cx={bX} cy={bY} r={bR} fill="hsl(var(--accent))" fillOpacity="0.3" />
          </>
        )}

        {/* Intersection: only overlapping region */}
        {operation === "intersection" && (
          <circle cx={bX} cy={bY} r={bR} fill="hsl(var(--primary))" fillOpacity="0.4" clipPath="url(#clipA)" />
        )}

        {/* A - B: A without the intersection */}
        {operation === "differenceAB" && (
          <circle cx={aX} cy={aY} r={aR} fill="hsl(var(--primary))" fillOpacity="0.3" mask="url(#maskNotB)" />
        )}

        {/* B - A: B without the intersection */}
        {operation === "differenceBA" && (
          <circle cx={bX} cy={bY} r={bR} fill="hsl(var(--accent))" fillOpacity="0.3" mask="url(#maskNotA)" />
        )}

        {/* Symmetric Difference: both circles without intersection */}
        {operation === "symmetricDifference" && (
          <>
            <circle cx={aX} cy={aY} r={aR} fill="hsl(var(--primary))" fillOpacity="0.3" mask="url(#maskNotB)" />
            <circle cx={bX} cy={bY} r={bR} fill="hsl(var(--accent))" fillOpacity="0.3" mask="url(#maskNotA)" />
          </>
        )}
      </>
    )
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-center text-foreground">Venn Diagram</h3>
      <div className="relative w-full aspect-square max-w-md mx-auto">
        <svg viewBox="0 0 400 300" className="w-full h-full">
          {renderHighlights()}

          {/* Set A Circle outline */}
          <circle
            cx={circlePositions.aX}
            cy={circlePositions.aY}
            r={circlePositions.aR}
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="3"
          />

          {/* Set B Circle outline */}
          <circle
            cx={circlePositions.bX}
            cy={circlePositions.bY}
            r={circlePositions.bR}
            fill="none"
            stroke="hsl(var(--accent))"
            strokeWidth="3"
          />

          {/* Labels */}
          <text x={circlePositions.labelAX} y="60" fontSize="20" fontWeight="bold" fill="hsl(var(--primary))">
            A
          </text>
          <text x={circlePositions.labelBX} y="60" fontSize="20" fontWeight="bold" fill="hsl(var(--accent))">
            B
          </text>

          {/* Elements in left only (A - B) */}
          {leftOnlyElements.slice(0, 5).map((elem, i) => (
            <text
              key={`left-${elem}`}
              x={circlePositions.leftElemX}
              y={120 + i * 20}
              fontSize="14"
              fill="hsl(var(--foreground))"
              fontWeight="500"
              textAnchor={relationship === "a-subset-b" || relationship === "b-subset-a" ? "middle" : "start"}
            >
              {elem}
            </text>
          ))}

          {/* Elements in intersection */}
          {intersectionElements.slice(0, 5).map((elem, i) => (
            <text
              key={`inter-${elem}`}
              x={circlePositions.interElemX}
              y={120 + i * 20}
              fontSize="14"
              fill="hsl(var(--foreground))"
              fontWeight="500"
              textAnchor="middle"
            >
              {elem}
            </text>
          ))}

          {/* Elements in right only (B - A) */}
          {rightOnlyElements.slice(0, 5).map((elem, i) => (
            <text
              key={`right-${elem}`}
              x={circlePositions.rightElemX}
              y={120 + i * 20}
              fontSize="14"
              fill="hsl(var(--foreground))"
              fontWeight="500"
              textAnchor={relationship === "b-subset-a" ? "middle" : "start"}
            >
              {elem}
            </text>
          ))}
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center text-sm">
        <div className="space-y-1">
          <div className="font-semibold text-foreground">{"A \\ B"}</div>
          <div className="text-muted-foreground">{operations.differenceAB.size} elements</div>
        </div>
        <div className="space-y-1">
          <div className="font-semibold text-foreground">{"A ∩ B"}</div>
          <div className="text-muted-foreground">{operations.intersection.size} elements</div>
        </div>
        <div className="space-y-1">
          <div className="font-semibold text-foreground">{"B \\ A"}</div>
          <div className="text-muted-foreground">{operations.differenceBA.size} elements</div>
        </div>
      </div>
    </div>
  )
}
