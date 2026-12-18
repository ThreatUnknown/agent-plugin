---
name: check-a-package
description: Checks a JavaScript or Python package when someone asks whether a dependency or a specific version is safe to use.
---

# Check a package

Follow `threat-unknown-safety`. Use only the Threat Unknown connector.

1. Call `supply_chain_check_package` with the exact package name, including its scope. Include the version when the person names one. Otherwise the check uses the latest version.
2. Report the verdict, explain any warning or block, and name any fixed version the tool recommends. Leave the project and its dependencies unchanged.
3. Report `not-checked` when the tool could not check the package. Treat `ok` as the result of the checks that ran.
