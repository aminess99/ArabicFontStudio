---
name: Font catalog source
description: The user-identified source website for the Arabic font collection in this project.
---

The Arabic font collection in this project was sourced from https://arbfonts.com/.

**Why:** The user confirmed this as the source site.

**How to apply:** Refer to arbfonts.com as the catalog's source when auditing provenance, attribution, or license information.

For additions requiring a specific license, a search-result match or public download is not sufficient proof. Verify the individual font page and the binary's embedded copyright/license metadata, check for conflicting component licenses, and compare the actual family name against the loaded catalog before counting it as new.

**Why:** Site searches for license terms also return unrelated title matches, weights, legacy versions, and pages whose license wording is incomplete. Some public Arbfonts downloads contain explicit redistribution bans or notices that a copy was cracked; the site's general free-download wording does not override those notices.

**How to apply:** Record only families whose page explicitly confirms the required license and whose family is not already represented in the catalog; treat unclear or mixed terms conservatively.

Do not rely on provenance manifests alone for duplicate checks. Scan the installed font assets and compare their internal family names; some existing font files may have no provenance entry.

**Why:** In this project, family records cover only a subset of the installed library, so a missing attribution record does not mean the family is new.

**How to apply:** Before adding a candidate, check both the provenance data and the actual font files' family metadata.