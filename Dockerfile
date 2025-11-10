FROM node

WORKDIR /nani

COPY package.json /nani/

RUN npm install

COPY . /nani/

ARG PORT=5001

ENV PORT=${PORT}

EXPOSE ${PORT}

CMD ["npm", "run","dev"]    