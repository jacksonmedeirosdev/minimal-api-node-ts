import fastify from 'fastify';
import cors from '@fastify/cors';

const server = fastify({logger: true});

// Habilitar CORS para permitir requisições de qualquer origem
server.register(cors, {
    origin: '*'
});


//crie um vetor com id, nome e localização de 5 equipes de Fórmula 1 e retorne em formato JSON
const teams = [
    {
        id: 1,
        name: 'Ferrari',
        location: 'Itália'
    },
    {
        id: 2,
        name: 'MacLaren',
        location: 'Reino Unido'
    },
    {
        id: 3,
        name: 'Red Bull',
        location: 'Áustria'
    },
    {
        id: 4,
        name: 'Mercedes',
        location: 'Reino Unido'
    },
    {
        id: 5,
        name: 'Aston Martin',
        location: 'Reino Unido'
    }
];

//agora crie pilotos para cada equipe, com id, nome e equipe
const drivers = [
    {   id: 1,
        name: 'Charles Leclerc',
        team: 'Ferrari'
    },
    {
        id: 2,
        name: 'Carlos Sainz',
        team: 'Ferrari'
    }
];


server.get('/teams', async (request, response) => {
    response.type('application/json').code(200);

    return {teams};
});


server.get('/drivers    ', async (request, response) => {
    response.type('application/json').code(200);

    return {drivers};
});

interface DriversParams {
    id: string;
}

server.get<{Params: DriversParams}>("/drivers/:id", async (request, response) => {
    const id = parseInt(request.params.id);
    const driver = drivers.find(d => d.id === id);

    if (!driver) {
        response.type('application/json').code(404);
        return {message: 'Driver not found'};
    }else{
        response.type('application/json').code(200);
        return {driver};
    }

});





const start = async () => {
    try {
        await server.listen({ port: 3333, host: '0.0.0.0' }, () => {
            server.log.info(`Server is running at http://localhost:3333`);
        });
    } catch (error) {
        server.log.error(error);
        process.exit(1);
    }
};

start();

