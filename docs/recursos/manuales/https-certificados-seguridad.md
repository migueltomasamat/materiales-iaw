---
hide:
  - navigation
---

# HTTPS, certificados TLS y seguridad web

Guía rápida de endurecimiento y cifrado en tránsito para entornos de laboratorio (intranet) y producción (Internet) en **Implantación de Aplicaciones Web (2.º ASIR)**.

## 1. Obtención de certificados TLS

### En producción con dominio público (Let's Encrypt + Certbot)

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d portal.ejemplo.es
# Verificar renovación automática
sudo certbot renew --dry-run
```

*(Alternativa moderna con renovación 100 % automática integrada: proxy inverso **Caddy**.)*

### En laboratorio local sin dominio público (`mkcert` o OpenSSL)

Con **`mkcert`** generas certificados confiables por el navegador sin alertas de seguridad:

```bash
mkcert -install
mkcert portal.asir.local cloud.asir.local office.asir.local
```

O con **OpenSSL** (certificado autofirmado válido 365 días con SAN):

```bash
openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
  -keyout intranet.key -out intranet.crt \
  -subj "/CN=intranet.asir.local" \
  -addext "subjectAltName=DNS:intranet.asir.local"
chmod 600 intranet.key
```

## 2. Plantilla de proxy inverso HTTPS en Nginx (con soporte WebSockets)

```nginx
server {
    listen 80;
    server_name cloud.asir.local;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name cloud.asir.local;

    ssl_certificate     /etc/ssl/certs/cloud.crt;
    ssl_certificate_key /etc/ssl/private/cloud.key;
    ssl_protocols       TLSv1.2 TLSv1.3;
    server_tokens       off;

    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}
```

## 3. Comandos de auditoría rápida

```bash
# Comprobar redirección 301 y cabeceras de seguridad
curl -I http://cloud.asir.local
curl -Ik https://cloud.asir.local

# Inspeccionar versión TLS, emisor y fecha de caducidad del certificado
openssl s_client -connect cloud.asir.local:443 -servername cloud.asir.local </dev/null 2>/dev/null \
  | openssl x509 -noout -issuer -subject -dates
```

---

[:lucide-arrow-left: Volver a Manuales adicionales](index.md)
