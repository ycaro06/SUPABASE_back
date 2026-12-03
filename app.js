
const express = require('express');
const supabaseClient = require('@supabase/supabase-js');
const morgan = require('morgan');
const cors = require('cors');

const app = express();

// Configuração do CORS
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Configurações do servidor
app.use(morgan('combined'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Conexão com Supabase
const supabase = supabaseClient.createClient(
    'https://gzsgaoblqsydyiwrdtuj.supabase.co',
    'sb_publishable_Q67K2Z-NuHmGJgtfgeV6lQ_RmambIpj'
);

// Listar todos os produtos
app.get('/products', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('products')
            .select();

        if (error) {
            return res.status(500).json(error);
        }

        console.log('Listando todos os produtos');
        res.json(data);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Buscar produto pelo ID
app.get('/products/:id', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('products')
            .select()
            .eq('id', req.params.id);

        if (error) {
            return res.status(500).json(error);
        }

        res.json(data);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Adicionar produto
app.post('/products', async (req, res) => {
    try {
        const { name, description, price } = req.body;

        const { error } = await supabase
            .from('products')
            .insert({
                name: name,
                description: description,
                price: price
            });

        if (error) {
            return res.status(500).json(error);
        }

        console.log('Produto cadastrado:', name);
        res.send('created!!');

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Atualizar produto
app.put('/products/:id', async (req, res) => {
    try {
        const { name, description, price } = req.body;

        const { error } = await supabase
            .from('products')
            .update({
                name: name,
                description: description,
                price: price
            })
            .eq('id', req.params.id);

        if (error) {
            return res.status(500).json(error);
        }

        res.send('updated!!');

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Excluir produto
app.delete('/products/:id', async (req, res) => {
    try {
        const { error } = await supabase
            .from('products')
            .delete()
            .eq('id', req.params.id);

        if (error) {
            return res.status(500).json(error);
        }

        console.log('Produto excluído:', req.params.id);
        res.send('deleted!!');

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Página inicial
app.get('/', (req, res) => {
    res.send('Hello I am working my friend Supabase <3');
});

// Rota padrão
app.get('/{*splat}', (req, res) => {
    res.send('Hello again I am working my friend to the moon and behind <3');
});

// Iniciar servidor
app.listen(3000, '0.0.0.0', () => {
    console.log('Ready on http://localhost:3000');
});
