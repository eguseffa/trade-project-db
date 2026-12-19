FROM node:20-alpine
WORKDIR /trade-app
COPY package*.json ./
RUN npm install
COPY . .
CMD ["npm", "start"]