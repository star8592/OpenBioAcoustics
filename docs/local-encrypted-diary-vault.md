# Local encrypted diary vault

The browser diary now stores its symptom and peak-flow entries as AES-256-GCM ciphertext in localStorage.

## Cryptographic design
- Passphrase-derived key using PBKDF2-HMAC-SHA-256 with 310,000 iterations and a random 128-bit salt.
- AES-256-GCM authenticated encryption.
- A fresh random 96-bit IV is generated for every save.
- The derived CryptoKey is held only in the current page's memory and is cleared when the user locks the vault or closes/reloads the page.
- The passphrase is not transmitted to the server and is not stored by the application.
- Legacy plaintext diary entries are migrated only after encrypted persistence succeeds; then the old plaintext key is removed.

## User consequences
- A forgotten passphrase cannot be recovered by the project.
- Clearing browser site data or losing the browser profile can destroy the only local copy. Users should make backups and protect them.
- The explicit JSON export is plaintext and may contain sensitive health information. It is generated only after a confirmation prompt and must be stored securely.
- Use a unique passphrase of at least 12 characters. Do not reuse device or account passwords.

## Security boundary
Encryption at rest reduces exposure if browser storage is copied while the vault is locked. It does not protect against malware, compromised browser extensions, active same-origin script injection (XSS), a compromised operating system, or someone accessing an unlocked session. localStorage is not a secure enclave.

This is a research prototype, not a certified health-record system. Before enrolling children or collecting identifiable clinical data, complete a privacy impact assessment, threat model, consent/assent process, access control design, retention/deletion policy, backup and recovery plan, and applicable ethics/legal review. Do not upload raw patient recordings or identifiable health data to public issues or repositories.
