#!/usr/bin/env bash
set -euo pipefail

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

log()  { echo -e "${GREEN}[INFO]${NC}  $*"; }
warn() { echo -e "${YELLOW}[WARN]${NC}  $*"; }
err()  { echo -e "${RED}[ERROR]${NC} $*" >&2; }

# ── 1. Check prerequisites ──
check_deps() {
    log "Verificando dependencias..."

    if ! command -v docker &>/dev/null; then
        err "Docker no está instalado. Instálalo: https://docs.docker.com/engine/install/"
        exit 1
    fi

    if ! docker compose version &>/dev/null; then
        err "Docker Compose plugin no encontrado. Instálalo: https://docs.docker.com/compose/install/"
        exit 1
    fi

    if ! command -v git &>/dev/null; then
        warn "Git no está instalado. Algunas funciones no estarán disponibles."
    fi

    log "Todas las dependencias OK."
}

# ── 2. Clone or update repository ──
setup_repo() {
    local repo_url="${REPO_URL:-}"
    local branch="${BRANCH:-main}"

    if [ -n "$repo_url" ] && [ ! -d ".git" ]; then
        log "Clonando repositorio: $repo_url (branch: $branch)"
        git clone --branch "$branch" "$repo_url" /tmp/deploy_tmp
        cp -r /tmp/deploy_tmp/* /tmp/deploy_tmp/.[!.]* . 2>/dev/null || true
        rm -rf /tmp/deploy_tmp
    elif [ -d ".git" ] && command -v git &>/dev/null; then
        log "Repositorio existente. Haciendo git pull..."
        git pull origin "$branch" || warn "git pull falló, continuando con la versión local"
    else
        log "Usando código local existente."
    fi
}

# ── 3. Configure environment ──
setup_env() {
    local env_file="${ENV_FILE:-.env}"

    if [ ! -f "$env_file" ]; then
        warn "No se encontró $env_file. Creando uno por defecto..."

        if [ -f "backend/.env" ]; then
            cp backend/.env "$env_file"
            log "Copiado backend/.env → $env_file"
        else
            cat > "$env_file" << 'EOF'
SECRET_KEY=$(openssl rand -hex 32)
EOF
            log "Creado $env_file con SECRET_KEY aleatoria."
        fi
    fi

    set -a
    source "$env_file"
    set +a

    log "Variables de entorno cargadas desde $env_file"
}

# ── 4. Build and start containers ──
deploy() {
    log "Construyendo imágenes Docker..."
    docker compose build --no-cache

    log "Iniciando contenedores..."
    docker compose up -d

    log "Esperando a que el backend esté listo..."
    for i in $(seq 1 30); do
        if curl -sf http://localhost:8000/api/health > /dev/null 2>&1; then
            log "Backend listo."
            break
        fi
        sleep 2
    done
}

# ── 5. Seed database (opcional) ──
seed_db() {
    if [ "${SEED:-false}" = "true" ]; then
        log "Ejecutando seed de base de datos..."
        docker compose run --rm backend python seed.py
        log "Base de datos poblada con datos demo."
    fi
}

# ── 6. Show status ──
show_status() {
    echo ""
    log "========== Despliegue completado =========="
    echo "  Frontend:  http://$(hostname -I 2>/dev/null | awk '{print $1}' || echo 'localhost')"
    echo "  Backend:   http://$(hostname -I 2>/dev/null | awk '{print $1}' || echo 'localhost'):8000/api/health"
    echo ""
    log "Credenciales por defecto:"
    echo "  Admin:  admin / admin123"
    echo "  Editor: editor / editor123"
    echo ""
    log "Comandos útiles:"
    echo "  docker compose logs -f       # Ver logs"
    echo "  docker compose restart       # Reiniciar servicios"
    echo "  docker compose down          # Detener todo"
    echo "  docker compose run backend python seed.py  # Re-poblar BD"
    echo ""
}

# ── Main ──
main() {
    echo "============================================"
    echo "  Solar Energy - Script de Despliegue"
    echo "============================================"
    echo ""

    check_deps
    setup_repo
    setup_env
    deploy
    seed_db
    show_status
}

main "$@"
