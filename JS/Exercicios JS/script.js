let  produtos = 
   [{nome:"hondas civics",
    "preco":70
   },
    {nome:"turbos t66",
     "preco":20
    },
    {nome:"motores spoon",
     "preco":55
    },
    {nome:"exaustao motec",
    "preco":15
    }]

const produtosCaros = produtos.filter(produto => produto.preco > 50)
console.log(produtos, produtosCaros) 