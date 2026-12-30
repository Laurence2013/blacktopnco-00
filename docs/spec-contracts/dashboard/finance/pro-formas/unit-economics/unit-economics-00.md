# Do not execute this .md file unless explicitly told to do so!
# ID is the draft ID
# Status is if the code snippet is either completed or in-progress
# Implement is where to implement the EARS, which file
# Verify is how to confirm the implementation passes
# Contract (Optional)

ID: draft-06
Status: completed
Implement: src/app/dashboard/services/pro-formas/pro-formas.service.ts
Verify: ng test --include=src/app/dashboard/services/pro-formas/pro-formas.service.spec.ts
Contract:
- Depends on: FirebaseService, PLATFORM_ID
- Exposes: public getUnitEconomics(): Observable<UnitEconomicsSectionDoc[]>
- Scope: Read raw unit-economics-00 documents only (no sorting or UI formatting).

Requirements (EARS):
1. THE ProFormasService SHALL expose public getUnitEconomics(): Observable<UnitEconomicsSectionDoc[]> using UnitEconomicsSectionDoc 
	FROM src/app/dashboard/interfaces/pro-formas.interface.ts.
2. IF the platform is not a browser (!isPlatformBrowser(this.platformId)), THEN getUnitEconomics() SHALL return of([]) without querying Firestore.
3. WHEN getUnitEconomics() is called in a browser, THE service SHALL read all documents from Firestore collection 'unit-economics-00' 
	AND map each document to UnitEconomicsSectionDoc (including id: doc.id).
4. IF Firestore throws an error, THEN getUnitEconomics() SHALL log the error with console.error(...) and return of([]).

ID: draft-07
Status: completed
Implement: src/app/dashboard/finance/pro-formas/unit-economics/unit-economics.ts
Verify: [
	ng test --include=src/app/dashboard/finance/pro-formas/unit-economics/unit-economics.spec.ts,
	ng test --include=src/app/dashboard/finance/pro-formas/pro-formas.spec.ts
]
Contract:
- Depends on: ProFormasService.getUnitEconomics(): Observable<UnitEconomicsSectionDoc[]>
- Exposes: public getUnitEconomics(): void
- State: protected readonly unitEconomics: Signal<readonly UnitEconomicsSectionDoc[]> (initial value: [])
- Scope: Load raw unit-economics-00 documents only (no sorting or UI formatting).

Requirements (EARS):
1. THE UnitEconomicsComponent SHALL initialize unitEconomics to an empty array ([]).
2. WHEN UnitEconomicsComponent is initialized, THE component SHALL invoke public getUnitEconomics(): void to fetch sections 
	FROM ProFormasService.getUnitEconomics().
3. WHEN ProFormasService.getUnitEconomics() emits documents, THE component SHALL update unitEconomics with the emitted UnitEconomicsSectionDoc[] array.
4. IF ProFormasService.getUnitEconomics() emits an empty array, THEN unitEconomics SHALL remain [].
5. WHEN UnitEconomicsComponent is destroyed, THE component SHALL automatically unsubscribe from ProFormasService.getUnitEconomics().
