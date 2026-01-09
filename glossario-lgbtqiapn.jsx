import React, { useState } from 'react';
import { Book, Heart, Users, Sparkles } from 'lucide-react';

export default function GlossarioLGBTQIAPN() {
  const [termSelecionado, setTermSelecionado] = useState(null);

  const termos = [
    {
      termo: "LGBTQIAPN+",
      categoria: "sigla",
      descricao: "Lésbicas, Gays, Bissexuais, Transgêneros, Queer/Questionando, Intersexo, Assexuais/Arromânticas, Pansexuais, Não-binárias e mais. Representa a diversidade de orientações sexuais e identidades de gênero.",
      cor: "from-pink-500 to-purple-500"
    },
    {
      termo: "Identidade de Gênero",
      categoria: "gênero",
      descricao: "Senso interno e individual de ser homem, mulher, ambos, nenhum ou estar em algum ponto do espectro de gênero. Não depende do sexo biológico atribuído ao nascer.",
      cor: "from-blue-400 to-cyan-400"
    },
    {
      termo: "Orientação Sexual",
      categoria: "sexualidade",
      descricao: "Atração emocional, romântica e/ou sexual que uma pessoa sente por outras. Inclui heterossexualidade, homossexualidade, bissexualidade, pansexualidade, assexualidade, entre outras.",
      cor: "from-red-400 to-pink-500"
    },
    {
      termo: "Transgênero",
      categoria: "gênero",
      descricao: "Pessoa cuja identidade de gênero difere do sexo atribuído no nascimento. Inclui homens trans, mulheres trans e pessoas não-binárias.",
      cor: "from-cyan-300 to-pink-300"
    },
    {
      termo: "Cisgênero",
      categoria: "gênero",
      descricao: "Pessoa cuja identidade de gênero corresponde ao sexo atribuído no nascimento.",
      cor: "from-blue-400 to-indigo-400"
    },
    {
      termo: "Não-binário",
      categoria: "gênero",
      descricao: "Identidade de gênero que não se encaixa exclusivamente nas categorias de homem ou mulher. Pode incluir identidades como agênero, gênero fluido, bigênero, entre outras.",
      cor: "from-yellow-400 to-purple-500"
    },
    {
      termo: "Gay",
      categoria: "sexualidade",
      descricao: "Pessoa que sente atração afetiva e/ou sexual por pessoas do mesmo gênero. Comumente usado para homens, mas pode ser usado por qualquer pessoa.",
      cor: "from-blue-500 to-purple-600"
    },
    {
      termo: "Lésbica",
      categoria: "sexualidade",
      descricao: "Mulher que sente atração afetiva e/ou sexual por outras mulheres.",
      cor: "from-orange-400 to-pink-500"
    },
    {
      termo: "Bissexual",
      categoria: "sexualidade",
      descricao: "Pessoa que sente atração afetiva e/ou sexual por pessoas de dois ou mais gêneros.",
      cor: "from-pink-500 via-purple-500 to-blue-500"
    },
    {
      termo: "Pansexual",
      categoria: "sexualidade",
      descricao: "Pessoa que sente atração afetiva e/ou sexual por pessoas independentemente de seu gênero. A atração não é limitada ou determinada pelo gênero.",
      cor: "from-pink-400 via-yellow-300 to-cyan-400"
    },
    {
      termo: "Assexual",
      categoria: "sexualidade",
      descricao: "Pessoa que não experimenta atração sexual ou experimenta em níveis muito baixos. Isso não impede conexões românticas ou emocionais.",
      cor: "from-gray-700 via-gray-400 to-purple-500"
    },
    {
      termo: "Queer",
      categoria: "identidade",
      descricao: "Termo guarda-chuva para pessoas que não se identificam como heterossexuais e/ou cisgênero. Ressignificado pela comunidade, é usado como forma de autoidentificação.",
      cor: "from-purple-500 to-pink-500"
    },
    {
      termo: "Intersexo",
      categoria: "biológico",
      descricao: "Pessoa nascida com características sexuais (genitais, cromossomos, hormônios) que não se encaixam nas definições típicas de sexo masculino ou feminino.",
      cor: "from-yellow-400 to-purple-600"
    },
    {
      termo: "Expressão de Gênero",
      categoria: "gênero",
      descricao: "Forma como uma pessoa manifesta seu gênero através de roupas, comportamento, aparência e outras características. Pode ou não corresponder à identidade de gênero.",
      cor: "from-teal-400 to-blue-500"
    },
    {
      termo: "Transição",
      categoria: "gênero",
      descricao: "Processo pelo qual uma pessoa transgênero passa para viver de acordo com sua identidade de gênero. Pode incluir mudanças sociais, médicas e/ou legais, conforme o desejo da pessoa.",
      cor: "from-cyan-300 to-pink-400"
    },
    {
      termo: "Deadname",
      categoria: "respeito",
      descricao: "Nome de registro que não corresponde à identidade de gênero da pessoa. Usar o deadname de alguém sem consentimento é desrespeitoso e prejudicial.",
      cor: "from-red-400 to-gray-600"
    },
    {
      termo: "Pronomes",
      categoria: "respeito",
      descricao: "Palavras usadas para se referir a alguém (ele/dele, ela/dela, elu/delu, etc.). Respeitar os pronomes de cada pessoa é fundamental para a dignidade e reconhecimento de sua identidade.",
      cor: "from-indigo-400 to-purple-500"
    },
    {
      termo: "Arromântico",
      categoria: "sexualidade",
      descricao: "Pessoa que não experimenta atração romântica ou experimenta em níveis muito baixos. Diferente de assexualidade, que se refere à atração sexual.",
      cor: "from-green-500 via-gray-500 to-gray-700"
    }
  ];

  const categorias = {
    sigla: { nome: "Sigla", icon: Book, cor: "bg-purple-500" },
    gênero: { nome: "Gênero", icon: Users, cor: "bg-blue-500" },
    sexualidade: { nome: "Sexualidade", icon: Heart, cor: "bg-pink-500" },
    identidade: { nome: "Identidade", icon: Sparkles, cor: "bg-purple-500" },
    biológico: { nome: "Biológico", icon: Users, cor: "bg-yellow-500" },
    respeito: { nome: "Respeito", icon: Heart, cor: "bg-red-500" }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Cabeçalho com Bandeira Trans */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden mb-8">
          <div className="h-4 flex">
            <div className="flex-1 bg-[#5BCEFA]"></div>
            <div className="flex-1 bg-[#F5A9B8]"></div>
            <div className="flex-1 bg-white"></div>
            <div className="flex-1 bg-[#F5A9B8]"></div>
            <div className="flex-1 bg-[#5BCEFA]"></div>
          </div>
          
          <div className="p-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
              Glossário LGBTQIAPN+
            </h1>
            <p className="text-gray-600 text-lg">
              Guia de nomenclaturas sobre população, gênero e sexualidade
            </p>
          </div>

          <div className="h-4 flex">
            <div className="flex-1 bg-[#5BCEFA]"></div>
            <div className="flex-1 bg-[#F5A9B8]"></div>
            <div className="flex-1 bg-white"></div>
            <div className="flex-1 bg-[#F5A9B8]"></div>
            <div className="flex-1 bg-[#5BCEFA]"></div>
          </div>
        </div>

        {/* Legenda de Categorias */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <h2 className="text-xl font-bold mb-4 text-gray-800">Categorias</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {Object.entries(categorias).map(([key, cat]) => {
              const Icon = cat.icon;
              return (
                <div key={key} className="flex items-center gap-2">
                  <div className={`${cat.cor} p-2 rounded-lg`}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-medium text-gray-700">{cat.nome}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Grid de Termos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {termos.map((item, index) => {
            const Icon = categorias[item.categoria].icon;
            const isExpanded = termSelecionado === index;
            
            return (
              <div
                key={index}
                onClick={() => setTermSelecionado(isExpanded ? null : index)}
                className={`bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
                  isExpanded ? 'md:col-span-2 lg:col-span-3' : ''
                }`}
              >
                <div className={`h-2 bg-gradient-to-r ${item.cor}`}></div>
                
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-gray-800 flex-1">
                      {item.termo}
                    </h3>
                    <div className={`${categorias[item.categoria].cor} p-2 rounded-lg ml-2`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  
                  <span className={`inline-block ${categorias[item.categoria].cor} text-white text-xs font-semibold px-3 py-1 rounded-full mb-3`}>
                    {categorias[item.categoria].nome}
                  </span>
                  
                  <p className={`text-gray-600 leading-relaxed ${isExpanded ? 'text-base' : 'text-sm line-clamp-3'}`}>
                    {item.descricao}
                  </p>
                  
                  {!isExpanded && (
                    <button className="mt-4 text-purple-600 hover:text-purple-800 text-sm font-semibold">
                      Clique para ler mais →
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Rodapé */}
        <div className="mt-12 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-2xl shadow-lg p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-3">Respeito e Diversidade</h3>
          <p className="text-lg opacity-90 max-w-3xl mx-auto">
            Cada pessoa merece ser tratada com dignidade e respeito. Este glossário é um ponto de partida para entender melhor a diversidade humana e promover um mundo mais inclusivo para todas as pessoas.
          </p>
          <div className="mt-6 flex justify-center gap-2">
            <Heart className="w-6 h-6 fill-current" />
            <Sparkles className="w-6 h-6 fill-current" />
            <Heart className="w-6 h-6 fill-current" />
          </div>
        </div>
      </div>
    </div>
  );
}
