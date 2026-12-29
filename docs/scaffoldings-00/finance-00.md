# Do not execute this .md file unless explicitly told to do so!
# ID is the draft ID
# Status is if the code snippet is either completed or in-progress
# Implement is where to implement the EARS, which file
# Verify is how to confirm the implementation passes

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
Implement: src/app/dashboard/finance/googlesheets/supplier-invoice/supplier-invoice.ts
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
Status: in-progress
Implement: 
