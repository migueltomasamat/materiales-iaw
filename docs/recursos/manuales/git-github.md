---
hide:
  - navigation
---

# Trabajando con Git y GitHub

Guía práctica de control de versiones para organizar despliegues (`compose.yml`, configuraciones de Nginx/Apache), scripts de copias de seguridad, proyectos PHP y personalizaciones de CMS en **Implantación de Aplicaciones Web (2.º ASIR)**.

## 1. Instalación y configuración inicial

```bash
sudo apt update && sudo apt install -y git
git config --global user.name "Tu Nombre y Apellidos"
git config --global user.email "tu.correo@ejemplo.es"
git config --global init.defaultBranch main
```

### Autenticación con GitHub por clave SSH (`ed25519`)

```bash
ssh-keygen -t ed25519 -C "tu.correo@ejemplo.es"
cat ~/.ssh/id_ed25519.pub
# Añadir en GitHub -> Settings -> SSH and GPG keys
ssh -T git@github.com
```

## 2. Regla de oro en ASIR: nunca subir secretos ni volúmenes

Antes del primer *commit* en cualquier proyecto de infraestructura web, crea un `.gitignore` adecuado:

```gitignore
.env
*.key
*.pem
*.sql
*.sql.gz
*.tar.gz
vendor/
node_modules/
wp-content/uploads/
.DS_Store
```

Versiona siempre una plantilla **`.env.example`** con nombres de variables y valores de muestra inofensivos.

## 3. Flujo diario de trabajo

```bash
git init
git status
git add .gitignore .env.example compose.yml README.md
git commit -m "Configuración inicial LEMP con Docker Compose"

git remote add origin git@github.com:usuario/practica-iaw-ud01.git
git push -u origin main
```

### Ramas y etiquetas para despliegues

```bash
# Probar un cambio de configuración o plugin en rama aparte
git switch -c feat/redis-cache
git add . && git commit -m "Activar caché de objetos Redis"
git switch main
git merge feat/redis-cache

# Etiquetar una versión estable lista para entrega o producción
git tag -a v1.0.0 -m "Despliegue verificado UD3"
git push origin main --tags
```

---

[:lucide-arrow-left: Volver a Manuales adicionales](index.md)
