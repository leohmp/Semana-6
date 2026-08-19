# 1. Imagem base: Node 22 no Alpine (leve)
FROM node:22-alpine

# instala o OpenSSL para o Prisma
RUN apk add --no-cache openssl

# 2. Diretório de trabalho dentro do container
WORKDIR /app

# 3. Copia o package.json e o package-lock.json
COPY package*.json ./
COPY prisma ./prisma/

# 4. Instala as dependências
RUN npm install

# 5. Gerar o Prisma Client
RUN npx prisma generate

# 6. Copiar o restante do código
COPY . .

# 8. Porta que a aplicação vai escutar
EXPOSE 3000

# 9. Comando para iniciar 
CMD ["npm", "run", "dev"]