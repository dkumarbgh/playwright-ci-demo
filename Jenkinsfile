// Same suite on Jenkins (what I used at L&W), running inside the Playwright Docker image.
pipeline {
  agent { docker { image 'mcr.microsoft.com/playwright:v1.65.2-noble' } }
  triggers { cron('H 2 * * *') }            // nightly
  environment { CI = 'true' }
  stages {
    stage('Install')   { steps { sh 'npm ci' } }
    stage('Typecheck') { steps { sh 'npx tsc --noEmit' } }
    stage('Smoke')     { steps { sh 'npx playwright test --grep @smoke' } }   // fail fast
    stage('Regression'){ steps { sh 'npx playwright test' } }   // full suite
  }
  post {
    always {
      junit allowEmptyResults: true, testResults: 'test-results/junit.xml'
      archiveArtifacts artifacts: 'test-results/**', allowEmptyArchive: true
    }
  }
}
