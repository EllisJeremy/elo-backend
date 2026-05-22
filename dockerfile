FROM node:20.19.6-alpine
WORKDIR /app
RUN apk add --no-cache python3 make g++
COPY package*.json ./
RUN npm install
COPY . .
ARG PORT=8080
EXPOSE ${PORT}
CMD ["npm", "start"]