/* @ts-self-types="./smime.d.ts" */
import * as wasm from "./smime_bg.wasm";
import { __wbg_set_wasm } from "./smime_bg.js";

__wbg_set_wasm(wasm);
wasm.__wbindgen_start();
export {
    SigningSystem, TrustStore, extract_certificate_from_p12, verify_smime_from_eml
} from "./smime_bg.js";
