FROM node:22

WORKDIR /app

COPY . .

RUN npm install --legacy-peer-deps

CMD ["npx","hardhat","node"]