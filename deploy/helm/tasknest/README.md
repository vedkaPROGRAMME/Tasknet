# TaskNest Helm Chart

A Helm chart for deploying the TaskNest full-stack application (PostgreSQL, FastAPI Backend, React Frontend) on Kubernetes.

## Prerequisites

- Kubernetes 1.19+
- Helm 3.2.0+

## Installing the Chart

To install the chart with the release name `tasknest`:

```bash
# From the project root
helm install tasknest deploy/helm/tasknest
```

## Uninstalling the Chart

To uninstall/delete the `tasknest` deployment:

```bash
helm uninstall tasknest
```

## Configuration

The following table lists the configurable parameters of the TaskNest chart and their default values.

| Parameter | Description | Default |
|-----------|-------------|---------|
| `global.environment` | Environment name | `dev` |
| `database.storage.size` | PVC Storage size | `10Gi` |
| `database.credentials.user` | Database user | `tasknest` |
| `backend.replicaCount` | Backend replicas | `2` |
| `frontend.replicaCount` | Frontend replicas | `2` |
| `frontend.service.nodePort` | NodePort for frontend | `30000` |

Override values using `--set` or a custom values file:

```bash
helm install tasknest deploy/helm/tasknest --set backend.replicaCount=3
```
