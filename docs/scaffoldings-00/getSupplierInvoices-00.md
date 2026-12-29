# Do not execute this .md file unless explicitly told to do so!
# Status is the draft ID
# Implement is where to implement the EARS, which file
# Verify is how to confirm the implementation passes

Status: draft-00
Implement: src/app/dashboard/services/finance/ledger/ledger.service.ts
Verify: ng test --include=src/app/dashboard/services/finance/ledger/ledger.service.spec.ts
1. CREATE 'getSupplierInvoiceDocs(): Observable<SupplierInvoices[]>{}' IN src/app/dashboard/services/finance/ledger/ledger.service.ts
	1-00. IMPORT 'SupplierInvoices' FROM '../interfaces/master-cashbook-doc.interface'. Inside method 'getSupplierInvoiceDocs()', 
		1-00-00: IF !isPlatformBrowser(this.platformId) THEN RETURN of([]).
	1-01. CONNECT to Firestore. GO TO Collection 'supplier-invoices-00' THEN GET ALL documents CODE 'snapshot.docs.map(...)'
		1-01-00: IF Error THEN catch error CODE 'catchError(...)', log error CODE 'console.error(...)', AND return CODE 'of([])'
