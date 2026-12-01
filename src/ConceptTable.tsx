import { useQuery } from '@tanstack/react-query'
import { countTransitiveSubtypes } from './domain/countTransitiveSubtypes'
import { conceptsQueryOptions } from './queries/concepts'
import { directSubtypeRelationsQueryOptions } from './queries/subtypes'

export const ConceptTable = () => {
    const conceptsQuery = useQuery(conceptsQueryOptions)
    const subtypeCountsQuery = useQuery({
        ...directSubtypeRelationsQueryOptions,
        select: countTransitiveSubtypes,
    })

    const countsByIri = subtypeCountsQuery.data

    return (
        <section className="concepts">
            {conceptsQuery.data && (
                <p>{conceptsQuery.data.length} {conceptsQuery.data.length === 1 ? 'concept' : 'concepten'}</p>
            )}

            {conceptsQuery.isPending && <p>Concepten laden…</p>}

            {conceptsQuery.isError && (
                <div className="notice">
                    <span>Concepten konden niet worden geladen.</span>
                    <button type="button" disabled={conceptsQuery.isFetching} onClick={() => conceptsQuery.refetch()}>
                        Opnieuw proberen
                    </button>
                </div>
            )}

            {conceptsQuery.data && subtypeCountsQuery.isPending && <p>Subtyperelaties laden…</p>}

            {conceptsQuery.data && subtypeCountsQuery.isError && (
                <div className="notice">
                    <span>
                        {countsByIri ? 'Aantallen konden niet worden bijgewerkt.' : 'Kon de subtypen niet ophalen.'}
                    </span>
                    <button type="button" disabled={subtypeCountsQuery.isFetching} onClick={() => subtypeCountsQuery.refetch()}>
                        Relaties opnieuw laden
                    </button>
                </div>
            )}

            {conceptsQuery.data && (
                <div className="table-scroll">
                    <table>
                        <thead>
                            <tr>
                                <th scope="col">Naam</th>
                                <th scope="col" className="number">Transitieve subtypen</th>
                            </tr>
                        </thead>
                        <tbody>
                            {conceptsQuery.data.map(({ IRI, naam }) => (
                                <tr key={IRI}>
                                    <td>{naam}</td>
                                    <td className="number">{countsByIri ? (countsByIri.get(IRI) ?? 0) : '-'}</td>
                                </tr>
                            ))}
                            {conceptsQuery.data.length === 0 && (
                                <tr><td colSpan={2}>Geen concepten gevonden.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    )
}
