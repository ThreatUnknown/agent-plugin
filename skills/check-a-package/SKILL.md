---
name: check-a-package
description: Use when about to add, upgrade or start using a JavaScript or Python dependency, including a new use of an existing package, or when asked whether a package or version is safe.
---

# Check a package

Follow `threat-unknown-safety`.

1. Call `supply_chain_check_package` with the exact package name, including its scope. Select the matching ecosystem, especially for Python packages. Include the exact version when known. Otherwise the check uses the latest version.
2. Report the verdict, the reasons that affect the person's decision, and any fixed version the tool names. For a block, stop and suggest a safer alternative. Explain warnings before proceeding. Leave dependency changes to the person unless separately authorized outside this check.
3. Report `not-checked` when the tool could not check the package. Treat `ok` as the result of the checks that ran.
