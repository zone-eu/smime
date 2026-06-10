/* tslint:disable */
/* eslint-disable */

export interface SmimeError {
    id: string;
    args: Map<string, string>;
}


/**
 * Checks related to the cryptographic signature and its representation
 */
export interface SignatureChecks {
    /**
     * Signature is valid over signed data (message digest)
     */
    signature_matches_signed_data: boolean;
    /**
     * Message digest matches content
     */
    message_digest_matches_content: boolean;
    /**
     * Other non-critical notes or warnings
     */
    other_notes?: SmimeError[];
    /**
     * Which type of RFC 9788 Header Protection is used
     */
    rfc9788_hp?: string;
    /**
     * If the signature uses RFC 9788
     */
    rfc9788: boolean;
    /**
     * Email addresses in signer certificate
     */
    certificate_emails?: string[];
    /**
     * Names in signer certificate
     */
    certificate_names?: string[];
}

/**
 * Debug information about the validation process
 */
export interface ValidationDetails {
    /**
     * Which trust store was used to validate the certificate.
     */
    trust_store_used: string;
    /**
     * If the certificate itself is valid
     */
    certificate_trusted_valid: boolean;
    /**
     * Certificate of this signer
     */
    certificate: string;
    /**
     * Status asserted by a verified stapled OCSP response (see [`crate::ocsp`]),
     * pinned to the trust-anchored issuer;
     * A verified `revoked` staple clears `certificate_trusted_valid`.
     * `None` when there is no staple for the signer
     */
    revocation_status?: StapledStatus;
    /**
     * If all the SCTs are valid (trust unknown)
     */
    scts_valid?: boolean;
    /**
     * Other non-critical notes or warnings
     */
    other_notes?: SmimeError[];
    /**
     * Checks done with the signature itself
     */
    checks: SignatureChecks;
}

/**
 * Information about a single CMS RecipientInfo
 */
export interface RecipientInfoSummary {
    /**
     * Issuer distinguished name
     */
    issuer: string;
    /**
     * Serial number (hex)
     */
    serial_number: string;
    /**
     * Key encryption algorithm, RFC name (e.g. `RSAES-PKCS1-v1_5`, `RSAES-OAEP`)
     */
    key_encryption_algorithm: string;
}

/**
 * Information about the encryption layer of the message
 */
export interface EncryptionInfo {
    /**
     * Content encryption cipher without key size (e.g. `AES-CBC`, `3DES-CBC`, `RC2-CBC`)
     */
    cipher: string;
    /**
     * Key size (e.g. `128-bit`, `192-bit`, `256-bit`)
     */
    key_size: string;
    /**
     * All recipients listed in the EnvelopedData
     */
    recipients: RecipientInfoSummary[];
}

/**
 * Result of one specific signer/signature
 * There may be more than one signature
 */
export interface SignerValidation {
    /**
     * Final result of the validation
     * Composite of certificate trust, checks done on the certificate and signature
     */
    signature_valid: boolean;
    /**
     * The chain of certificates to a trusted root, as fingerprints
     */
    chain?: string[];
    /**
     * Detailed information about the validation process
     */
    validation_details: ValidationDetails;
    /**
     * Signing time from the PKCS#7 structure
     */
    signing_time?: string;
}

/**
 * The certificate status asserted by a verified stapled OCSP response
 */
export type StapledStatus = "good" | "revoked" | "unknown";

/**
 * The complete signature result
 */
export interface SmimeValidationResult {
    /**
     * Which signing system was used to sign the message
     */
    signing_system: SigningSystem;
    /**
     * Who were the signers and if their signatures were valid
     */
    signers: SignerValidation[];
    /**
     * Errors that occurred during validation
     */
    failures?: SmimeError[];
    /**
     * Content that was actually signed
     */
    signed_content?: number[];
    /**
     * Sender address that can be displayed to the user
     */
    from_address: string | undefined;
    /**
     * Sender comment/name that can be displayed to the user
     */
    from_comment?: string;
    /**
     * Date of the message
     */
    date?: string;
    /**
     * Encryption layer information (populated when EnvelopedData is encountered)
     */
    encryption_info?: EncryptionInfo;
}


/**
 * Which signing system was used to sign the message
 */
export enum SigningSystem {
    /**
     * Signature is multipart/signed and S/MIME
     */
    MultipartSignedSMIME = 0,
    /**
     * Signature is application/pkcs7-mime (CMS, S/MIME)
     */
    MIMEPartSMIME = 1,
    /**
     * Signature is multipart/signed and PGP
     */
    MultipartSignedPGP = 2,
    /**
     * Signature is application/pgp (PGP)
     */
    MIMEPartPGP = 3,
    /**
     * Unknown or missing
     */
    Other = 4,
}

export enum TrustStore {
    /**
     * Builtin trust store (Mozilla S/MIME trust store)
     */
    Builtin = 0,
    /**
     * Debug certificates
     */
    Debug = 1,
}

/**
 * Decrypt an encrypted S/MIME message with the given PKCS#8 private key PEM and
 * recipient certificate PEM, then verify any enclosed signature.
 * Throws on unparseable PEM input; decryption and verification failures are
 * reported in the result's `failures`.
 */
export function decrypt_and_verify_smime_from_eml(eml_text: string, private_key_pem: string, recipient_cert_pem: string): SmimeValidationResult;

/**
 * Extract the first subscriber (non-CA) certificate from a PKCS#12 (.p12/.pfx) bundle as PEM.
 * Throws an `Error` whose `id` property is one of `err-pkcs12-password-required`,
 * `err-pkcs12-wrong-password`, `err-pkcs12-no-certificate` or `err-pkcs12-parse`.
 */
export function extract_certificate_from_p12(p12: Uint8Array, password?: string | null): string;

/**
 * Extract the private key from a PKCS#12 (.p12/.pfx) bundle as PKCS#8 PEM.
 * Throws an `Error` whose `id` property is one of `err-pkcs12-password-required`,
 * `err-pkcs12-wrong-password`, `err-pkcs12-no-private-key` or `err-pkcs12-parse`.
 */
export function extract_private_key_from_p12(p12: Uint8Array, password?: string | null): string;

export function verify_smime_from_eml(eml_text: string): SmimeValidationResult;
