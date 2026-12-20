# Jenkins Calculator — Cloud Computing Task 4 (CI/CD and Jenkins Pipeline)

A small Node.js calculator with unit tests, built and tested automatically by a Jenkins pipeline.

## Project layout

| Path | What it is |
| --- | --- |
| `src/calculator.js` | Calculator: add, subtract, multiply, divide, power, squareRoot, factorial (with input validation) |
| `src/index.js` | Command-line entry point, e.g. `node src/index.js add 2 3` |
| `test/*.test.js` | 22 unit tests using Node's built-in test framework (`node:test`) |
| `Jenkinsfile` | Declarative Jenkins pipeline |

## Run locally (Node.js 20+)

    npm run build     # syntax-checks the sources
    npm test          # runs the unit tests
    npm run test:ci   # runs the tests and writes a JUnit report to reports/junit.xml

## Jenkins pipeline

The `Jenkinsfile` has three stages:

1. **Clone Repository**: cleans the workspace and clones this repository (`main` branch).
2. **Build**: prints the Node/npm versions and runs `npm run build`.
3. **Run Unit Tests**: runs `npm run test:ci` and publishes `reports/junit.xml` with the JUnit plugin, so the results appear on the build's **Test Result** page.

It runs on Linux agents (`sh`) and Windows agents (`bat`). Plugins used: Pipeline, Git, JUnit, Workspace Cleanup, Timestamper.

To run it: in Jenkins, create a **Pipeline** job, choose **Pipeline script from SCM**, set SCM to Git with this repository's URL and branch `*/main`, script path `Jenkinsfile`, then click **Build Now**.
