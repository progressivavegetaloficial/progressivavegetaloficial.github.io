// FLUXO da conversa. Cada etapa tem mensagens da loja (msgs) e depois:
//  - input: a cliente digita (guarda em vars[var])
//  - opcoes: botões de resposta rápida
//  - next: segue sozinho
// {nome} e {cidade} são trocados pelo que a cliente digitou.
// Baseado no roteiro oficial do produtor (Havana Cosméticos, Drive dos afiliados).
window.FLUXO = {
  contato: { nome: "Thaís • Progressiva Vegetal", foto: "m/avatar.jpg" },
  primeiraMensagemCliente: "Oi! Vi o anúncio da Progressiva Vegetal e quero saber mais 😊",
  links: {
    // Checkouts de agendamento da Logzz (afiliado mem5ymdw3), ofertas com entrega garantida
    um: "https://entrega.logzz.com.br/pay/mem5ymdw3/01-progressiva-vegetal-havana-1x170-entrega-garantida-080526",
    dois: "https://entrega.logzz.com.br/pay/mem5ymdw3/progressiva-vegetal-havana-2x225-entrega-garantida-080526"
  },
  inicio: "abertura",
  etapas: {
    abertura: {
      msgs: [
        { t: "text", v: "Oii, tudo bem? 😊" },
        { t: "text", v: "Aqui é a Thaís, da *Havana Cosméticos*. Que bom que você chamou!" },
        { t: "text", v: "Antes, como posso te chamar?" }
      ],
      input: { var: "nome", placeholder: "Digite seu nome", tipo: "nome" },
      next: "conhece"
    },
    conhece: {
      msgs: [
        { t: "text", v: "Muito prazer, {nome}! 💜" },
        { t: "text", v: "Me conta: você já faz algum alisamento no cabelo?" }
      ],
      opcoes: [
        { l: "Já faço progressiva", next: "resultados", evento: "faz_progressiva" },
        { l: "Faço no salão, mas sai caro", next: "resultados", evento: "faz_salao" },
        { l: "Nunca fiz", next: "resultados", evento: "nunca_fez" }
      ]
    },
    resultados: {
      msgs: [
        { t: "text", v: "Perfeito! Vou te mostrar alguns resultados que as nossas clientes mandaram pra gente, um minutinho 👇" },
        { t: "image", v: "m/antes_depois_1.jpg", legenda: "Antes e depois, aplicado em casa ✨", pausa: 4000 },
        { t: "image", v: "m/antes_2.jpg", legenda: "Antes", pausa: 3500 },
        { t: "image", v: "m/depois_2.jpg", legenda: "Depois 😍", pausa: 2500 },
        { t: "text", v: "Olha a diferença, {nome}! E ela fez sozinha em casa." },
        { t: "text", v: "Quer ver o vídeo de uma cliente mostrando como ficou o cabelo dela?" }
      ],
      opcoes: [
        { l: "Quero ver!", next: "resultados2" },
        { l: "Quero saber como usa", next: "modo" }
      ]
    },
    resultados2: {
      msgs: [
        { t: "text", v: "Essa é a Luciane 👇" },
        { t: "video", v: "m/depoimento.mp4", poster: "m/depoimento.jpg", dur: "0:20", pausa: 4500 },
        { t: "text", v: "E olha essa mensagem que uma cliente mandou essa semana 🥰" },
        { t: "image", v: "m/print_05.jpg", pausa: 4000 },
        { t: "text", v: "Quer que eu te mostre como aplica? É bem simples" }
      ],
      opcoes: [
        { l: "Quero, como usa?", next: "modo" },
        { l: "É sem formol?", next: "produto" }
      ]
    },
    modo: {
      msgs: [
        { t: "text", v: "É bem simples, você mesma faz em casa 👇" },
        { t: "video", v: "m/modo_usar.mp4", poster: "m/modo_usar.jpg", dur: "0:38", pausa: 5000,
          legenda: "✨ *Modo de uso* ✨\n\nSeguindo esse passo a passo você fica com o cabelo:\n✅ Brilhoso\n✅ Lisinho\n✅ Macio\n✅ Hidratado" },
        { t: "text", v: "Resumindo: lava o cabelo com o seu próprio shampoo, aplica, deixa agir uns *40 minutinhos*, tira o excesso, seca e passa a chapinha. Só isso!" }
      ],
      opcoes: [
        { l: "É sem formol?", next: "produto" },
        { l: "Quanto rende?", next: "produto" }
      ]
    },
    produto: {
      msgs: [
        { t: "text", v: "Ela é *sem formol*, não tem cheiro forte e não arde os olhos. É feita com aminoácidos e ativos vegetais, com queratina e colágeno que fortalecem os fios." },
        { t: "video", v: "m/apresentacao.mp4", poster: "m/apresentacao.jpg", dur: "0:13", pausa: 4000, legenda: "Testada dermatologicamente e com registro na Anvisa" },
        { t: "audio", v: "m/500ml.mp3", dur: "0:13" },
        { t: "text", v: "O frasco tem *500 ml* e rende até *10 aplicações*. Cada aplicação dura em média de 2 a 3 meses no cabelo.\n\nNo salão uma progressiva custa de R$ 150 a R$ 300 *por vez*. Com um frasco você faz várias em casa 😉" }
      ],
      opcoes: [
        { l: "Quero saber o valor", next: "cidade" },
        { l: "Tenho uma dúvida", next: "duvidas" }
      ]
    },
    duvidas: {
      msgs: [ { t: "text", v: "Claro! Qual é a sua dúvida? 👇" } ],
      opcoes: [
        { l: "Sou loira / tenho luzes", next: "d_loira" },
        { l: "Quanto tempo dura?", next: "d_dura" },
        { l: "Posso usar grávida?", next: "d_gravida" },
        { l: "Criança pode usar?", next: "d_crianca" },
        { l: "Tenho química no cabelo", next: "d_quimica" },
        { l: "Quero saber o valor", next: "cidade" }
      ]
    },
    d_loira: { msgs: [ { t: "audio", v: "m/loiras.mp3", dur: "0:12" }, { t: "text", v: "Pode sim! Só não deixa a chapinha no máximo, pra não amarelar os fios 😉" } ], next: "mais_duvida" },
    d_dura: { msgs: [ { t: "audio", v: "m/duracao.mp3", dur: "0:23" } ], next: "mais_duvida" },
    d_gravida: { msgs: [ { t: "audio", v: "m/gravida.mp3", dur: "0:09" }, { t: "text", v: "O recomendado é usar só depois dos 3 meses de gestação e evitar o contato com o couro cabeludo." } ], next: "mais_duvida" },
    d_crianca: { msgs: [ { t: "audio", v: "m/crianca.mp3", dur: "0:12" }, { t: "text", v: "O recomendado é a partir dos 12 anos." } ], next: "mais_duvida" },
    d_quimica: { msgs: [ { t: "text", v: "Ela é compatível com as outras químicas: luzes, botox, selagem e tintura. Só recomendamos um intervalo de *2 meses* depois de outra química." }, { t: "text", v: "Se for pintar, faz a progressiva primeiro e pinta uns 3 dias depois 😉" } ], next: "mais_duvida" },
    mais_duvida: {
      msgs: [ { t: "text", v: "Ficou mais alguma dúvida, {nome}?" } ],
      opcoes: [
        { l: "Tenho outra dúvida", next: "duvidas" },
        { l: "Não, quero saber o valor", next: "cidade" }
      ]
    },
    cidade: {
      msgs: [
        { t: "text", v: "Bem rapidinho, antes de te passar as promoções: de qual *cidade* você é?" },
        { t: "text", v: "Assim eu já vejo se consigo liberar o *pagamento só na entrega* pra sua região 🚚" }
      ],
      input: { var: "cidade", placeholder: "Digite sua cidade", tipo: "cidade" },
      next: "@verifica_cidade"
    },
    cidade_ok: {
      msgs: [
        { t: "text", v: "Boa notícia, {nome}! 🎉 Temos estoque de pronta entrega perto de *{cidade}*." },
        { t: "text", v: "Dependendo do seu endereço, a entrega chega *amanhã* ou em poucos dias, e você só paga quando receber, direto com o entregador." }
      ],
      next: "whats"
    },
    cidade_talvez: {
      msgs: [
        { t: "text", v: "Hum, não achei *{cidade}* na minha lista de pronta entrega 🤔" },
        { t: "text", v: "Mas a lista muda toda semana! No agendamento o sistema confere pelo seu *CEP* na hora. Se aparecer a data de entrega, é porque atende aí e você paga só quando receber." }
      ],
      next: "whats"
    },
    whats: {
      msgs: [
        { t: "text", v: "Ah, {nome}, me passa seu *WhatsApp com DDD*? 📲" },
        { t: "text", v: "É por ele que eu te aviso quando o pedido sair pra entrega, pra você não perder o entregador 😉" }
      ],
      input: { var: "whatsapp", placeholder: "(11) 91234-5678", tipo: "whatsapp" },
      opcoes: [ { l: "Prefiro não passar", next: "valores", evento: "whats_recusou" } ],
      next: "valores"
    },
    whats_erro: {
      msgs: [ { t: "text", v: "Acho que faltou algum número 🤔 Me manda com o DDD, assim: (11) 91234-5678" } ],
      input: { var: "whatsapp", placeholder: "(11) 91234-5678", tipo: "whatsapp" },
      opcoes: [ { l: "Prefiro não passar", next: "valores", evento: "whats_recusou" } ],
      next: "valores"
    },
    valores: {
      msgs: [
        { t: "image", v: "m/preco170.jpg", pausa: 3000 },
        { t: "text", v: "{nome}, um frasco sozinho sai *R$ 170*. Mas comigo hoje você leva *2 frascos por R$ 225*, o segundo sai por só *R$ 55* 😱" },
        { t: "text", v: "São até *20 aplicações*: dá pra você usar o ano todo, ou dividir com uma amiga, sua mãe ou sua filha." },
        { t: "text", v: "E pode ficar tranquila: o pagamento é *só na entrega*, direto com o entregador. Dinheiro, Pix ou cartão (dependendo da região, em até 12x)." },
        { t: "text", v: "Posso separar os seus 2 frascos? É só me dar o OK que eu já deixo o agendamento pronto pra você 💜" }
      ],
      opcoes: [
        { l: "OK, separa os 2 pra mim!", next: "fechar_dois", evento: "escolheu_2" },
        { l: "Prefiro só 1 frasco", next: "fechar_um", evento: "escolheu_1" },
        { l: "Ainda tenho uma dúvida", next: "duvidas" }
      ],
      lembrete: { seg: 45, v: "{nome}, posso deixar os seus 2 frascos separados? É só me dar o OK aqui embaixo 😊" }
    },
    fechar_um: {
      msgs: [
        { t: "text", v: "Ótima escolha! 💜" },
        { t: "link", oferta: "um", titulo: "Agendar entrega: 1 Progressiva Vegetal", desc: "R$ 170,00 • pagamento só na entrega", texto: "É só tocar aqui embaixo, preencher seu endereço e escolher o *dia da entrega* 👇" }
      ],
      fim: true
    },
    fechar_dois: {
      msgs: [
        { t: "text", v: "Prontinho, {nome}! Separei os seus 2 frascos 💜 É a opção mais pedida." },
        { t: "link", oferta: "dois", titulo: "Agendar entrega: 2 Progressivas Vegetais", desc: "R$ 225,00 • pagamento só na entrega", texto: "É só tocar aqui embaixo, preencher seu endereço e escolher o *dia da entrega* 👇" }
      ],
      fim: true
    }
  }
};
