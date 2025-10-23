import{
  FastifyInstance,
  FastifyPluginOptions,
  FastifyRequest,
  FastifyReply
} from 'fastify'
import{ CreateNutritionController } from './controllers/CreateNutritionController'


export async function routes(fastify: FastifyInstance, options: FastifyPluginOptions){

    fastify.get("/teste",(request: FastifyRequest, reply: FastifyReply) => {
     
      let responseText =  "```json\n{\n  \"nome\": \"Matheus\",\n  \"sexo\": \"Masculino\",\n  \"idade\": 28,\n  \"altura\": 1.80,\n  \"peso\": 74,\n  \"objetivo\": \"undefined\",\n  \"refeicoes\": [\n    {\n      \"horario\": \"07:00\",\n      \"nome\": \"Cafe da Manha\",\n      \"alimentos\": [\n        \"2 ovos mexidos ou cozidos\",\n        \"2 fatias de pao integral (aproximadamente 50g)\",\n        \"1 colher de sopa de pasta de amendoim integral ou 1/4 de abacate\",\n        \"1 fruta de tamanho medio (ex: banana ou maca)\",\n        \"1 copo (200ml) de cafe preto sem acucar ou cha\"\n      ]\n    },\n    {\n      \"horario\": \"10:00\",\n      \"nome\": \"Lanche da Manha\",\n      \"alimentos\": [\n        \"1 iogurte natural desnatado (150g)\",\n        \"1 colher de sopa de aveia em flocos finos\",\n        \"1 fruta pequena (ex: pera ou tangerina)\"\n      ]\n    },\n    {\n      \"horario\": \"13:00\",\n      \"nome\": \"Almoco\",\n      \"alimentos\": [\n        \"150g de frango grelhado, peixe assado ou carne bovina magra\",\n        \"4 colheres de sopa de arroz integral ou batata doce cozida\",\n        \"4 colheres de sopa de feijao\",\n        \"Salada verde a vontade (alface, rucula, agriao)\",\n        \"Legumes cozidos no vapor ou refogados (brócolis, couve-flor, cenoura) a vontade\",\n        \"1 colher de sopa de azeite extra virgem para temperar a salada\"\n      ]\n    },\n    {\n      \"horario\": \"16:30\",\n      \"nome\": \"Lanche da Tarde\",\n      \"alimentos\": [\n        \"100g de queijo cottage ou 2 fatias de queijo branco (minas frescal)\",\n        \"5-6 castanhas do para ou amendoas\"\n      ]\n    },\n    {\n      \"horario\": \"19:30\",\n      \"nome\": \"Jantar\",\n      \"alimentos\": [\n        \"120g de peito de frango desfiado, ovos mexidos ou atum em agua\",\n        \"Salada completa (folhas verdes, tomate, pepino, palmito, grao de bico) a vontade\",\n        \"1 batata doce pequena cozida ou 3 colheres de sopa de quinoa\"\n      ]\n    },\n    {\n      \"horario\": \"22:00\",\n      \"nome\": \"Ceia\",\n      \"alimentos\": [\n        \"1 copo (200ml) de leite desnatado ou bebida vegetal sem acucar\",\n        \"Ou 100g de queijo cottage\"\n      ]\n    }\n  ],\n  \"suplementos\": [\n    \"Multivitaminico/Mineral (para garantir o aporte de micronutrientes, devido ao objetivo indefinido e atividade leve)\",\n    \"Omega-3 (Oleos de peixe - para saude cardiovascular e cerebral geral)\",\n    \"Vitamina D3 (especialmente se ha pouca exposicao solar)\"\n  ]\n}\n```"

      try{

        //Extrair o JSON
        let jsonString = responseText.replace(/```\w*\n/g, '').replace(/\n```/g,'').trim();

        let jsonObject = JSON.parse(jsonString)

        return reply.send({ data:  jsonObject });

      }catch(err){
        console.log(err);
      }
       reply.send({ok: true})
    })

   fastify.post("/create",async(request: FastifyRequest, reply: FastifyReply) =>{
    return new CreateNutritionController().handle(request,reply)
}) 

}