# Kubernetes Deployment Quick Reference

This file contains common kubectl commands for deploying and managing TaskNest in Kubernetes.

## Prerequisites

```bash
# Check if kubectl is installed
kubectl version --client

# Check cluster connection
kubectl cluster-info

# For Minikube users
minikube status
```

## Load Docker Images (Minikube only)

```bash
# Load backend image
minikube image load docker-compose-backend:latest

# Load frontend image
minikube image load docker-compose-frontend:latest

# Verify images are loaded
minikube image ls | grep tasknest
```

## Deploy TaskNest

```bash
# Create namespace
kubectl apply -f deploy/k8s/namespace.yaml

# Deploy database
kubectl apply -f deploy/k8s/database/

# Wait for database to be ready
kubectl wait --for=condition=ready pod -l app=tasknest-db -n tasknest --timeout=120s

# Deploy backend
kubectl apply -f deploy/k8s/backend/

# Wait for backend to be ready
kubectl wait --for=condition=ready pod -l app=tasknest-backend -n tasknest --timeout=120s

# Deploy frontend
kubectl apply -f deploy/k8s/frontend/

# Wait for frontend to be ready
kubectl wait --for=condition=ready pod -l app=tasknest-frontend -n tasknest --timeout=120s
```

## Verify Deployment

```bash
# Check all pods
kubectl get pods -n tasknest

# Check services
kubectl get svc -n tasknest

# Check deployments
kubectl get deployments -n tasknest

# Check persistent volume claims
kubectl get pvc -n tasknest

# Get all resources
kubectl get all -n tasknest
```

## Access the Application

```bash
# For Minikube - get frontend URL
minikube service tasknest-frontend -n tasknest --url

# For port-forward (alternative)
kubectl port-forward -n tasknest svc/tasknest-frontend 3000:80

# Access backend API
kubectl port-forward -n tasknest svc/tasknest-backend 8000:8000
```

## View Logs

```bash
# Backend logs
kubectl logs -n tasknest -l app=tasknest-backend --tail=50 -f

# Frontend logs
kubectl logs -n tasknest -l app=tasknest-frontend --tail=50 -f

# Database logs
kubectl logs -n tasknest -l app=tasknest-db --tail=50 -f

# Logs from specific pod
kubectl logs -n tasknest <pod-name>
```

## Troubleshooting

```bash
# Describe pod (see events and status)
kubectl describe pod -n tasknest <pod-name>

# Get pod details
kubectl get pod -n tasknest <pod-name> -o yaml

# Execute command in pod
kubectl exec -it -n tasknest <pod-name> -- /bin/sh

# Test database connection from backend pod
kubectl exec -it -n tasknest <backend-pod> -- curl http://tasknest-db:5432

# Test backend from frontend pod
kubectl exec -it -n tasknest <frontend-pod> -- wget -O- http://tasknest-backend:8000/health
```

## Scale Deployments

```bash
# Scale backend
kubectl scale deployment tasknest-backend -n tasknest --replicas=3

# Scale frontend
kubectl scale deployment tasknest-frontend -n tasknest --replicas=3

# Check scaling status
kubectl get deployments -n tasknest
```

## Update Deployments

```bash
# After rebuilding images
minikube image load docker-compose-backend:latest
minikube image load docker-compose-frontend:latest

# Restart deployments to use new images
kubectl rollout restart deployment tasknest-backend -n tasknest
kubectl rollout restart deployment tasknest-frontend -n tasknest

# Check rollout status
kubectl rollout status deployment tasknest-backend -n tasknest
```

## Cleanup

```bash
# Delete all resources in namespace
kubectl delete namespace tasknest

# Or delete individual components
kubectl delete -f deploy/k8s/frontend/
kubectl delete -f deploy/k8s/backend/
kubectl delete -f deploy/k8s/database/
kubectl delete -f deploy/k8s/namespace.yaml
```

## Common Issues

### Pods in ImagePullBackOff
```bash
# For Minikube, ensure images are loaded
minikube image load docker-compose-backend:latest
minikube image load docker-compose-frontend:latest

# Verify imagePullPolicy is set to Never in deployments
```

### Pods in CrashLoopBackOff
```bash
# Check logs
kubectl logs -n tasknest <pod-name>

# Check events
kubectl describe pod -n tasknest <pod-name>

# Common causes:
# - Database not ready (backend waiting for DB)
# - Wrong environment variables
# - Health check failing
```

### PVC Pending
```bash
# Check PVC status
kubectl get pvc -n tasknest

# Check storage classes
kubectl get storageclass

# For Minikube, ensure default storage class exists
kubectl get storageclass standard
```

### Service Not Accessible
```bash
# For Minikube NodePort services
minikube service tasknest-frontend -n tasknest --url

# Check if service endpoints are ready
kubectl get endpoints -n tasknest

# Verify pods are running and ready
kubectl get pods -n tasknest
```
