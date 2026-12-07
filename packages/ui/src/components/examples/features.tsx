/**
 * The five core features as a walkthrough: what each is, three numbered pointers, where it lives in
 * Invana, and its example.
 *
 * The ids and names are the repository README's Core features; nothing else of it is restated here.
 * Each pointer's position is the number on the part of the example that shows it.
 */
import type { ComponentType } from "react";
import {
  AskExample,
  ConnectExample,
  GovernExample,
  ModelExample,
  TraceExample,
} from "./examples";

export interface Pointer {
  /** The bold name: the thing to do or find. */
  name: string;
  /** What it does. */
  text: string;
}

export interface Feature {
  /** Stable key: the anchor a site links to. */
  id: string;
  /** A stepper's label. */
  short: string;
  /** The README's feature name. */
  title: string;
  /** Where it lives in Invana, shown over the title and on the example. */
  where: string;
  /** One sentence on what it is. */
  what: string;
  /** Three, in the order of the numbers on the example. */
  pointers: [Pointer, Pointer, Pointer];
  Example: ComponentType;
}

export const FEATURES: Feature[] = [
  {
    id: "governed-access",
    short: "Govern",
    title: "Governed access",
    where: "Govern › Worlds and Guardrails",
    what: "Decide what a person or the assistant may see, and what may never leave.",
    pointers: [
      {
        name: "Create a World",
        text: "the models, types, time window and map area a person sees.",
      },
      {
        name: "Add a Guardrail",
        text: "to mask a field as •••, or keep it from ever leaving.",
      },
      {
        name: "One set of rules",
        text: "applies to queries, records, loads and boards.",
      },
    ],
    Example: GovernExample,
  },
  {
    id: "graph-database",
    short: "Connect",
    title: "Your graph database, no copy",
    where: "Settings › Connections",
    what: "Invana reads your graph where it lives, in Cypher or Gremlin, with one query plan.",
    pointers: [
      {
        name: "Pick your database",
        text: "Neo4j, Memgraph, ArcadeDB, JanusGraph or TinkerGraph.",
      },
      {
        name: "Enter its address",
        text: "Invana reads the graph in place. Nothing is copied.",
      },
      {
        name: "Test the connection",
        text: "before you add it, so a wrong address shows now.",
      },
    ],
    Example: ConnectExample,
  },
  {
    id: "ontology-editor",
    short: "Model",
    title: "Ontology editor",
    where: "Model › New model",
    what: "Name the node and edge types in your data, then publish the model.",
    pointers: [
      {
        name: "Start from the data",
        text: "or from a file, a starter, or blank.",
      },
      {
        name: "Pick the labels",
        text: "to read. Invana drafts the node and edge types.",
      },
      {
        name: "Review the draft, then publish",
        text: "Explore and the assistant read only published models.",
      },
    ],
    Example: ModelExample,
  },
  {
    id: "assistant",
    short: "Ask",
    title: "Assistant and live boards",
    where: "Explore",
    what: "Ask in plain words. The assistant builds a board of up to 12 live panels.",
    pointers: [
      { name: "Ask", text: "a question in plain words." },
      {
        name: "Read the board",
        text: "a graph, table, map, chart or narrative, each panel a live query.",
      },
      {
        name: "Trace a number",
        text: "every number in the narrative points at a panel's value.",
      },
    ],
    Example: AskExample,
  },
  {
    id: "observability",
    short: "Trace",
    title: "LLM observability",
    where: "Conversations and usage",
    what: "See exactly what every LLM and every tool was sent, and what came back. Tokens and usage come with it.",
    pointers: [
      {
        name: "Open a conversation",
        text: "as a trace of its steps: each LLM call, tool call and query.",
      },
      {
        name: "Click a step",
        text: "to see what it was sent: the prompt to the LLM, the arguments to a tool.",
      },
      {
        name: "Check what came back",
        text: "and what was masked on the way. Guardrails show •••, so you can prove what never left.",
      },
    ],
    Example: TraceExample,
  },
];
