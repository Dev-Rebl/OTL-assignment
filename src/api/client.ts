import { z } from "zod";
import { getJson } from "./getJson";

const conceptSchema = z.object({
  IRI: z.string(),
  naam: z.string(),
});

const conceptsResponseSchema = z.object({
  data: z.array(conceptSchema),
});

const iriBindingSchema = z.object({
  type: z.literal("uri"),
  value: z.string(),
});

const sparqlResponseSchema = z.object({
  results: z.object({
    bindings: z.array(
      z.object({
        child: iriBindingSchema,
        parent: iriBindingSchema,
      }),
    ),
  }),
});

export type Concept = z.infer<typeof conceptSchema>;
export type SubtypeRelation = { child: string; parent: string };

const directSubtypeRelationsSparql = `
  SELECT DISTINCT ?child ?parent
  WHERE {
    ?child <http://www.w3.org/2000/01/rdf-schema#subClassOf> ?parent .
    FILTER(isIRI(?child) && isIRI(?parent))
  }
`;

export const getConcepts = async (signal?: AbortSignal): Promise<Concept[]> => {
  const response = await getJson("concepten", signal);
  return conceptsResponseSchema.parse(response).data;
};

export const getDirectSubtypeRelations = async (
  signal?: AbortSignal,
): Promise<SubtypeRelation[]> => {
  const params = new URLSearchParams({ query: directSubtypeRelationsSparql });
  const response = await getJson(`sparql?${params}`, signal);
  const { results } = sparqlResponseSchema.parse(response);

  return results.bindings.map(({ child, parent }) => ({
    child: child.value,
    parent: parent.value,
  }));
};
