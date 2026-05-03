pipeline {
    agent any
    environment {
        DOCKER_USER   = "ananthapad7"
        SERVER_IMAGE  = "ananthapad7/jenkins-server"
        CLIENT_IMAGE  = "ananthapad7/jenkins-client"
        EC2_IP        = "13.203.94.140"
    }
    stages {
        stage('Checkout') {
            steps {
                echo '📥 Checking out code...'
                checkout scm
            }
        }
        stage('Build Server Image') {
            steps {
                dir('server') {
                    sh 'docker build -t ananthapad7/jenkins-server:${BUILD_NUMBER} .'
                    sh 'docker tag ananthapad7/jenkins-server:${BUILD_NUMBER} ananthapad7/jenkins-server:latest'
                }
            }
        }
        stage('Build Client Image') {
            steps {
                dir('client') {
                    sh 'docker build -t ananthapad7/jenkins-client:${BUILD_NUMBER} .'
                    sh 'docker tag ananthapad7/jenkins-client:${BUILD_NUMBER} ananthapad7/jenkins-client:latest'
                }
            }
        }
        stage('Push to DockerHub') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub-creds',
                    usernameVariable: 'DOCKER_USERNAME',
                    passwordVariable: 'DOCKER_PASSWORD'
                )]) {
                    sh 'echo $DOCKER_PASSWORD | docker login -u ananthapad7 --password-stdin'
                    sh 'docker push ananthapad7/jenkins-server:latest'
                    sh 'docker push ananthapad7/jenkins-client:latest'
                }
            }
        }
        stage('Deploy') {
            steps {
                sh 'docker stop jenkins-server || true'
                sh 'docker rm   jenkins-server || true'
                sh 'docker stop jenkins-client || true'
                sh 'docker rm   jenkins-client || true'
                sh 'docker run -d --name jenkins-server --restart always -p 5000:5000 ananthapad7/jenkins-server:latest'
                sh 'docker run -d --name jenkins-client --restart always -p 80:80 ananthapad7/jenkins-client:latest'
            }
        }
        stage('Health Check') {
            steps {
                sh 'sleep 5'
                sh 'docker ps | grep jenkins-server'
                sh 'docker ps | grep jenkins-client'
            }
        }
        stage('Cleanup') {
            steps {
                sh 'docker image prune -f'
            }
        }
    }
    post {
        success {
            echo '✅ SUCCESS!'
            echo '🌐 http://13.203.94.140:80'
            echo '⚙️  http://13.203.94.140:5000/health'
        }
        failure {
            echo '❌ FAILED!'
            sh 'docker logs jenkins-server || true'
            sh 'docker logs jenkins-client || true'
        }
    }
}
