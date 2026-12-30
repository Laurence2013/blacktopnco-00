# Do not execute this .md file unless explicitly told to do so!
# ID is the draft ID
# Status is if the code snippet is either completed or in-progress
# Implement is where to implement the EARS, which file
# Verify is how to confirm the implementation passes
# Contract (Optional)

ID: draft-00
Status: completed
Implement: src/app/dashboard/services/finance/ledger/ledger.service.ts
Verify: ng test --include=src/app/dashboard/services/finance/ledger/ledger.service.spec.ts
1. CREATE 'getSupplierInvoiceDocs(): Observable<SupplierInvoices[]>{}'
	1-00. IMPORT 'SupplierInvoices' FROM '../interfaces/master-cashbook-doc.interface'. Inside method 'getSupplierInvoiceDocs()', 
		1-00-00: IF !isPlatformBrowser(this.platformId) THEN RETURN of([]).
	1-01. CONNECT to Firestore. GO TO Collection 'supplier-invoices-00' THEN GET ALL documents CODE 'snapshot.docs.map(...)'
		1-01-00: IF Error THEN catch error CODE 'catchError(...)', log error CODE 'console.error(...)', AND return CODE 'of([])'

ID: draft-01
Status: completed
Implement: src/app/dashboard/finance/bookkeeping/supplier-invoice/supplier-invoice.ts
Verify: [
		ng test --include=src/app/dashboard/finance/googlesheets/supplier-invoice/supplier-invoice.spec.ts,
		ng test --include=src/app/dashboard/finance/googlesheets/googlesheets.spec.ts
	]
1. INJECT 'LedgerService' AND 'DestroyRef' using 'inject()'.
2. CREATE 'public constructor(){}' AND call 'this.getSupplierInvoices()'.
3. CREATE 'public getSupplierInvoices(): void {...}'
	3-00: CALL 'this.ledgerService.getSupplierInvoiceDocs()'
	3-01: PIPE 'takeUntilDestroyed(this.destroyRef)' AND subscribe -> 'this.supplierInvoices.set(docs)'

ID: draft-02
Status: completed
Implement: src/app/dashboard/services/pro-formas/pro-formas.service.ts
Verify: ng test --include=src/app/dashboard/services/pro-formas/pro-formas.service.spec.ts
1. IMPORT 'InputSectionDoc' FROM src/app/dashboard/interfaces/pro-formas.interface.ts AND INJECT 'FirebaseService' AND 'PLATFORM_ID' using 'inject()'.
2. CREATE 'getInputs(): Observable<InputSectionDoc[]>{}'
		2-00: IF !isPlatformBrowser(this.platformId) THEN RETURN of([]).
		2-01: CONNECT to Firestore. GO TO Collection 'inputs-00', GET ALL documents RETURN as CODE 'snapshot.docs.map(...)'
		2-02: IF Error THEN catch error CODE 'catchError(...)', log error CODE 'console.error(...)', AND return CODE 'of([])'

ID: draft-03
Status: completed
Implement: src/app/dashboard/finance/pro-formas/inputs/inputs.ts
Verify: [
		ng test --include=src/app/dashboard/finance/pro-formas/inputs/inputs.spec.ts,
		ng test --include=src/app/dashboard/finance/pro-formas/pro-formas.spec.ts
	]
1. INJECT 'ProFormasService' AND 'DestroyRef' using 'inject()'. CODE 'private readonly proFormasService = inject(ProFormasService)'
2. CREATE signal 'protected readonly inputSections = signal<readonly InputSectionDoc[]>([])' AND computed 'sortedInputSections' sorted by 'sectionOrder'.
3. CREATE 'public constructor(){}' AND call 'this.getInputs()'.
4. CREATE 'public getInputs(): void {...}'
	4-00: CALL 'this.proFormasService.getInputs()'
	4-01: PIPE 'takeUntilDestroyed(this.destroyRef)' AND subscribe -> 'this.inputSections.set(docs)'

ID: draft-04
Status: completed
Implement: src/app/dashboard/services/pro-formas/pro-formas.service.ts
Verify: ng test --include=src/app/dashboard/services/pro-formas/pro-formas.service.spec.ts
1. THE ProFormasService SHALL expose public getSupplierQuotes(): Observable<SupplierQuoteDoc[]> using SupplierQuoteDoc 
	from src/app/dashboard/interfaces/pro-formas.interface.ts.
2. IF the platform is not a browser (!isPlatformBrowser(this.platformId)), THEN getSupplierQuotes() SHALL return of([]) 
	without querying Firestore.
3. WHEN getSupplierQuotes() is called in a browser, THE service SHALL read all documents from Firestore collection 
	'supplier-quotes-00' and map each document to SupplierQuoteDoc (including id: doc.id).
4. IF Firestore throws an error, THEN getSupplierQuotes() SHALL log the error with console.error(...) and return of([]).

ID: draft-05
Status: completed
Implement: src/app/dashboard/finance/pro-formas/supplier-quotes/supplier-quotes.ts
Verify: [
	ng test --include=src/app/dashboard/finance/pro-formas/supplier-quotes/supplier-quotes.spec.ts,
	ng test --include=src/app/dashboard/finance/pro-formas/pro-formas.spec.ts
]
Contract:
- Depends on: ProFormasService.getSupplierQuotes(): Observable<SupplierQuoteDoc[]> 
- State: protected readonly supplierQuotes: Signal<readonly SupplierQuoteDoc[]> (initial value: [])
- Scope: Load raw supplier-quotes-00 records only (VAT & landed-cost calculations deferred to a later draft).

Requirements (EARS):
1. THE SupplierQuotesComponent SHALL initialize supplierQuotes to an empty array ([]). 
2. WHEN SupplierQuotesComponent is initialized, THE component SHALL invoke public getSupplierQuotes(): void to fetch quotes from
ProFormasService.getSupplierQuotes().
3. WHEN ProFormasService.getSupplierQuotes() emits documents, THE component SHALL update supplierQuotes with the emitted SupplierQuoteDoc[] array.
4. IF ProFormasService.getSupplierQuotes() emits an empty array, THEN supplierQuotes SHALL remain []. 
5. WHEN SupplierQuotesComponent is destroyed, THE component SHALL automatically unsubscribe from ProFormasService.getSupplierQuotes().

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
2. WHEN UnitEconomicsComponent is initialized, THE component SHALL invoke public getUnitEconomics(): void to fetch sections from ProFormasService.getUnitEconomics().
3. WHEN ProFormasService.getUnitEconomics() emits documents, THE component SHALL update unitEconomics with the emitted UnitEconomicsSectionDoc[] array.
4. IF ProFormasService.getUnitEconomics() emits an empty array, THEN unitEconomics SHALL remain [].
5. WHEN UnitEconomicsComponent is destroyed, THE component SHALL automatically unsubscribe from ProFormasService.getUnitEconomics().
