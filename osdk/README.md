<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kanae — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kanae-v1`
- **Display Name**: Kanae Fiscal Flow Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kanaeFiscalFlowToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kanaeFiscalFlowToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `FiscalNode` (PK: `entityId`) — A disclosed government fiscal entity or sub-entity within the global flow graph, serving as a source or sink for fund movements.
- `FundFlowEdge` (PK: `edgeId`) — A directed edge representing a disclosed monetary transfer between two fiscal nodes, carrying amount and provenance metadata.
- `CharterGate` (PK: `gateId`) — A governance checkpoint that validates whether a set of fund flows conforms to disclosure charter rules before assembly.
- `FlowNarrative` (PK: `narrativeId`) — A rendered narrative document describing assembled fiscal flows in human-readable form, published for transparency.
- `VisualizationManifest` (PK: `manifestId`) — A declarative manifest specifying how fiscal flow data should be rendered visually, including layout and projection parameters.
- `MethodNote` (PK: `noteId`) — An annotation record documenting the methodology or assumptions behind a specific flow assembly or projection step.
