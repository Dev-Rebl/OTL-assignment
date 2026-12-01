import { expect, test } from "vitest";
import { countTransitiveSubtypes } from "./countTransitiveSubtypes";

test("counts the six direct and indirect subtypes of Overweg", () => {
  const counts = countTransitiveSubtypes([
    { parent: "Overweg", child: "Actief-Beveiligde-Overweg" },
    { parent: "Overweg", child: "Dienstoverpad" },
    { parent: "Overweg", child: "Niet-Actief-Beveiligde-Overweg" },
    {
      parent: "Actief-Beveiligde-Overweg",
      child: "Elektrisch-Bediende-hele-Overwegbomen",
    },
    {
      parent: "Actief-Beveiligde-Overweg",
      child: "Half-Automatisch-Beveiligde-Overweg",
    },
    { parent: "Actief-Beveiligde-Overweg", child: "Overweg-Met-Perronfunctie" },
  ]);

  expect(counts.get("Overweg")).toBe(6);
});

test("counts a shared subtype once and excludes the starting concept in a cycle", () => {
  const counts = countTransitiveSubtypes([
    { parent: "a", child: "b" },
    { parent: "a", child: "c" },
    { parent: "b", child: "d" },
    { parent: "c", child: "d" },
    { parent: "d", child: "a" },
  ]);

  expect(counts.get("a")).toBe(3);
});
