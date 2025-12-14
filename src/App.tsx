import { Box, Grid, VStack } from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";

import { GRAPH_DATA } from "./data/entities";
import type { GraphEntity } from "./data/entities";
import { EntityCard } from "./components/EntityCard";

/* =====================
   SVG helpers
===================== */

type Point = { x: number; y: number };

function rect(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  return {
    left: r.left + window.scrollX,
    right: r.right + window.scrollX,
    top: r.top + window.scrollY,
    bottom: r.bottom + window.scrollY,
    width: r.width,
    height: r.height
  };
}

const bottomCenter = (el: HTMLElement): Point => {
  const r = rect(el);
  return { x: r.left + r.width / 2, y: r.bottom };
};

const topCenter = (el: HTMLElement): Point => {
  const r = rect(el);
  return { x: r.left + r.width / 2, y: r.top };
};

const rightCenter = (el: HTMLElement): Point => {
  const r = rect(el);
  return { x: r.right, y: r.top + r.height / 2 };
};

const leftCenter = (el: HTMLElement): Point => {
  const r = rect(el);
  return { x: r.left, y: r.top + r.height / 2 };
};

/* =====================
   Connector
===================== */

function Connector({
  id,
  from,
  to,
  label
}: {
  id: string;
  from: Point;
  to: Point;
  label?: string;
}) {
  const isHorizontal = from.y === to.y;

  const d = isHorizontal
    ? `M ${from.x} ${from.y} H ${to.x}`
    : `
        M ${from.x} ${from.y}
        H ${(from.x + to.x) / 2}
        V ${to.y}
        H ${to.x}
      `;

  const isCollaboration = Boolean(label);

  return (
    <>
      {/* LINE */}
      <path
        id={id}
        d={d}
        fill="none"
        stroke={isCollaboration ? "#3182CE" : "#718096"} // blue vs gray
        strokeWidth={2}
        strokeDasharray="4 4"
        strokeLinecap="round"
      />

      {/* LABEL BUBBLE */}
      {isCollaboration && (
        <g>
   <text
  fontSize="12px"
  fontWeight="500"
  fill="white"
  dominantBaseline="middle"
  filter="url(#label-bg)"
>

            <textPath
              href={`#${id}`}
              startOffset="50%"
              textAnchor="middle"
            >
              {label}
            </textPath>
          </text>

        </g>
      )}
    </>
  );
}


/* =====================
   APP
===================== */

export default function App() {
  const { entities, relationships } = GRAPH_DATA;
  const [collabOffset, setCollabOffset] = useState(0);


  const entityMap = entities;

  // build hierarchy order (parents → children)
  const parentEdges = relationships.filter(r => r.type === "PARENT");
  const collabEdges = relationships.filter(r => r.type === "COLLABORATION");

  // find top-level nodes (no incoming PARENT edge)
  const childIds = new Set(parentEdges.map(r => r.to));
  const roots = parentEdges
    .map(r => r.from)
    .filter(id => !childIds.has(id));

  const hierarchy: GraphEntity[] = [];

  function dfs(id: string) {
    hierarchy.push(entityMap[id]);
    parentEdges
      .filter(r => r.from === id)
      .forEach(r => dfs(r.to));
  }

  roots.forEach(dfs);

  const mainRefs = useRef<(HTMLDivElement | null)[]>([]);
  const collabRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [paths, setPaths] = useState<
    { id: string; from: Point; to: Point; label?: string }[]
  >([]);
  useEffect(() => {
    const next: typeof paths = [];

    // hierarchy connectors
    for (let i = 0; i < mainRefs.current.length - 1; i++) {
      const a = mainRefs.current[i];
      const b = mainRefs.current[i + 1];
      if (a && b) {
        next.push({
          id: `hier-${i}`,
          from: bottomCenter(a),
          to: topCenter(b)
        });
      }
    }

    // collaboration connectors
    collabEdges.forEach((r, i) => {
      const fromIndex = hierarchy.findIndex(e => e.id === r.from);
      const fromEl = mainRefs.current[fromIndex];
      const toEl = collabRefs.current[i];

      if (!fromEl || !toEl) return;

      const start = rightCenter(fromEl);
      const end = leftCenter(toEl);

      next.push({
        id: `collab-${i}`,
        from: start,
        to: { x: end.x, y: start.y },
        label: "Collaboration"
      });

      // 🔥 ALIGN COLUMN (only once)
      if (i === 0) {
        const dy = start.y - end.y;
        setCollabOffset(dy);
      }
    });

    setPaths(next);
  }, [hierarchy.length, collabEdges.length]);


  return (
    <Box position="relative" minH="100vh" bg="gray.50">
      {/* SVG */}
      <Box position="absolute" inset={0} pointerEvents="none">
        <svg width="100%" height="100%">
          <defs>
  <filter id="label-bg" x="-20%" y="-50%" width="140%" height="200%">
    <feFlood floodColor="#3182CE" result="bg" />
    <feComposite in="bg" in2="SourceGraphic" operator="in" />
    <feGaussianBlur stdDeviation="0" />
    <feMerge>
      <feMergeNode in="bg" />
      <feMergeNode in="SourceGraphic" />
    </feMerge>
  </filter>
</defs>
          {paths.map(p => (
            
            <Connector key={p.id} {...p} />
          ))}
        </svg>
      </Box>

      <Grid templateColumns="auto auto" gap={20} p={10}>
        {/* Hierarchy */}
        <VStack gap={6} align="stretch">
          {hierarchy.map((e, i) => (
            <EntityCard
              key={e.id}
              entity={e}
              ref={(el) => {
                mainRefs.current[i] = el;
              }}
            />
          ))}
        </VStack>

        {/* Collaborations */}
        <VStack
          gap={6}
          align="stretch"
          transform={`translateY(${collabOffset}px)`}
        >

          {collabEdges.map((r, i) => {
            const e = entityMap[r.to];

            return (
              <EntityCard
                key={e.id}
                entity={e}
                ref={(el) => {
                  collabRefs.current[i] = el;
                }}
              />
            );
          })}
        </VStack>

      </Grid>
    </Box>
  );
}
