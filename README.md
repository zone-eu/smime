# rust-smime

This is a very barebones S/MIME implementation for email in Rust. It verifies both "clear" and "opaque" signatures. 

Use at your own risk, the library has not been reviewed.

Can be compiled into WASM for web use-cases, example can be found in `./demo`.

### Extras

This project implements a few additional features compared to other clients that are worth highlighting:

* RSA-PSS, EcDSA and Ed25519, ML-DSA signatures and certificates
* Enforcement of CA/B Forum S/MIME BR
* RFC 9788 (Header Protection) support (limited to what's relevant for signed messages)
* RFC 5940 (Additional CMS Revocation Information Choices) support

Because they're either unused or extremely rare in the S/MIME ecosystem only initial support exists for the following:

* Timestamp response parsing (but trust is not checked)
* SCT parsing (but trust is not checked)
* CRL and OCSP (no automatic fetching just yet, they're only read from CMS)

All of these features should make this implementation more strict compared to others. Additional test cases welcome.

## RFC compliance

The `rfc` directory contains a list of RFCs the library implements or is aware of. Also helpful as a quick reference.