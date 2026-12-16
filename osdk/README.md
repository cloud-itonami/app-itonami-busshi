<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-busshi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-busshi-v1`
- **Display Name**: Busshi Commodity Observatory
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `busshiCommodityObservatoryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `busshiCommodityObservatoryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CommodityMaterial` (PK: `entityId`) — A tracked commodity or raw material (gold, silver, rare metals, energy, agricultural softs) keyed on material identity.
- `SupplyConcentrationObservation` (PK: `entityId`) — A bounded, observation-only record of supply concentration metrics for a commodity material — never a trade signal or target-list entry.
- `ResilienceAssessment` (PK: `entityId`) — A multi-generational (子・孫) wellbecoming risk assessment derived from supply concentration observations — a resilience map, never a target-list.
- `KotobaDatomEntry` (PK: `entityId`) — A single Datom log entry emitted into the Kotoba mesh for cross-actor resilience routing.
- `IeFlowState` (PK: `entityId`) — State machine tracking the information-exchange flow lifecycle for busshi observation pipelines.
- `SocialPublicationRecord` (PK: `entityId`) — A record of aggregate resilience observations published through the social-publication pipeline for public-operations transparency.
