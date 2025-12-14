export type RelationshipType = "PARENT" | "COLLABORATION";

export interface GraphEntity {
  id: string;
  name: string;
  subtitle?: string;
  isMine: boolean;
}

export interface Relationship {
  from: string;
  to: string;
  type: RelationshipType;
}

export interface GraphResponse {
  entities: Record<string, GraphEntity>;
  relationships: Relationship[];
}


export const GRAPH_DATA: GraphResponse = {
  entities: {
    iisc_001: {
      id: "iisc_001",
      name: "IISc",
      subtitle: "Indian Institute of Science",
      isMine: false
    },
    cds_002: {
      id: "cds_002",
      name: "CDS",
      subtitle: "Computational & Data Sciences",
      isMine: true
    },
    aiex_lab_123: {
      id: "aiex_lab_123",
      name: "Airex Lab",
      subtitle: "Autonomous Systems Research",
      isMine: false
    },
    child_01: {
      id: "child_01",
      name: "Research Group A",
      isMine: false
    },
    child_02: {
      id: "child_02",
      name: "Research Group B",
      isMine: false
    },
    indiaai_100: {
      id: "indiaai_100",
      name: "IndiaAI Mission",
      subtitle: "IndiaAI Mission",
      isMine: false
    }
  },

  relationships: [
    { from: "iisc_001", to: "cds_002", type: "PARENT" },
    { from: "cds_002", to: "aiex_lab_123", type: "PARENT" },
    { from: "aiex_lab_123", to: "child_01", type: "PARENT" },
    { from: "aiex_lab_123", to: "child_02", type: "PARENT" },

    { from: "aiex_lab_123", to: "indiaai_100", type: "COLLABORATION" }
  ]
};
