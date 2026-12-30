# Do not execute this .md file unless explicitly told to do so!
# ID is the draft ID
# Status is if the code snippet is either completed or in-progress
# Implement is where to implement the EARS, which file
# Verify is how to confirm the implementation passes
# Contract (Optional)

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
