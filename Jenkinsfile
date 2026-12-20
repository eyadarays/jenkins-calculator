// Jenkins declarative pipeline for the calculator project.
// Stages: Clone Repository -> Build -> Run Unit Tests
// Works on Linux/macOS agents (sh) and Windows agents (bat).
// Requires Node.js 20+ on the agent's PATH.

def runCommand(String command) {
    if (isUnix()) {
        sh command
    } else {
        bat command
    }
}

pipeline {
    agent any

    environment {
        REPO_URL = 'https://github.com/eyadarays/jenkins-calculator.git'
        BRANCH   = 'main'
    }

    options {
        skipDefaultCheckout(true)   // the clone is done explicitly in the first stage
        timestamps()
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }

    stages {
        stage('Clone Repository') {
            steps {
                cleanWs()
                git url: env.REPO_URL, branch: env.BRANCH
                runCommand('git log -1 --oneline')
            }
        }

        stage('Build') {
            steps {
                runCommand('node --version')
                runCommand('npm --version')
                runCommand('npm run build')
            }
        }

        stage('Run Unit Tests') {
            steps {
                runCommand('npm run test:ci')
            }
            post {
                always {
                    // Publishes the results so Jenkins shows the "Test Result" page and trend chart
                    junit 'reports/junit.xml'
                }
            }
        }
    }

    post {
        success { echo 'Pipeline finished successfully: all unit tests passed.' }
        failure { echo 'Pipeline failed. Check the stage logs and test report above.' }
    }
}
