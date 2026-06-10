/* @ts-self-types="./smime.d.ts" */
import * as wasm from "./smime_bg.wasm";
import { __wbg_set_wasm } from "./smime_bg.js";

__wbg_set_wasm(wasm);
wasm.__wbindgen_start();
export {
    SigningSystem, TrustStore, decrypt_and_verify_smime_from_eml, extract_certificate_from_p12, extract_private_key_from_p12, verify_smime_from_eml
} from "./smime_bg.js";
