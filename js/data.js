// ═══════════════════════════════════════
// GAME DATA — Hunter Legacy 3.0
// ═══════════════════════════════════════

const GAME = {

especies: [
  {id:'humano',nome:'Humano',pve:3,desl:9,nado:4.5,tam:'Médio',attrBonus:'+2 em 1 ou +1 em 2',
    variantes:['Normal (+2 talentos)','Zoldyck (Res. Venenos + Instintos Bestiais)','Escória da Cidade Meteoro','Kurta','Gyudondond']},
  {id:'formiga',nome:'Formiga Quimera',pve:6,desl:9,nado:1.5,tam:'Pequeno/Médio/Grande',attrBonus:'+2 em 1 ou +1 em 2',
    variantes:['Bestiais (preconceito Severo)','Humanoides (preconceito Médio)','Quase Humanos']},
  {id:'kiriko',nome:'Kiriko',pve:4,desl:12,nado:4.5,tam:'Médio',attrBonus:'+2 em 1 ou +1 em 2',
    variantes:['Humanos (6 formas)','Bestas Mágicas','Híbridos']}
],

categorias: [
  {id:'aprimorador',nome:'Aprimorador',dadoVida:'d12',pvBase:12,pvMed:7,attrPrinc:'Força',
    salvaguardas:['Força','Constituição'],cor:'#e8a534',icon:'💪',
    abr:'FOR/AGI', habInata:'Corpo de Lutador ou Prof. Avançada'},
  {id:'emissor',nome:'Emissor',dadoVida:'d10',pvBase:10,pvMed:6,attrPrinc:'Agilidade',
    salvaguardas:['Força','Agilidade'],cor:'#4a9eff',icon:'🔵',
    abr:'AGI', habInata:'Prof. Avançada ou Corpo de Lutador'},
  {id:'transmutador',nome:'Transmutador',dadoVida:'d10',pvBase:10,pvMed:6,attrPrinc:'Agilidade',
    salvaguardas:['Força','Constituição'],cor:'#b44aff',icon:'💜',
    abr:'AGI', habInata:'Corpo de Lutador ou Prof. Avançada'},
  {id:'conjurador',nome:'Conjurador',dadoVida:'d8',pvBase:8,pvMed:5,attrPrinc:'Sabedoria',
    salvaguardas:['Constituição','Sabedoria'],cor:'#4aff8b',icon:'💚',
    abr:'SAB', habInata:'Corpo de Lutador ou Prof. Avançada'},
  {id:'manipulador',nome:'Manipulador',dadoVida:'d8',pvBase:8,pvMed:5,attrPrinc:'Sabedoria',
    salvaguardas:['Constituição','Sabedoria'],cor:'#ff4a6a',icon:'❤️',
    abr:'SAB', habInata:'Corpo de Lutador ou Prof. Avançada'},
  {id:'especialista',nome:'Especialista',dadoVida:'d6',pvBase:6,pvMed:4,attrPrinc:'Presença',
    salvaguardas:['Espírito','Presença'],cor:'#ff9f4a',icon:'🔶',
    abr:'PRE', habInata:'Uma a sua escolha'}
],

origens: [
  {id:'acompanhante',nome:'Acompanhante',salv:'Presença',pericias:'Atuação, Enganação, Furtividade, História, Intuição, Investigação, Persuasão, Prestidigitação',talento:'Eloquente',ava:'Presença'},
  {id:'aprendiz',nome:'Aprendiz Marcial',salv:'Força',pericias:'Atletismo, Acrobacia, Intimidação, Intuição, Percepção, Sobrevivência',talento:'Marcial',ava:'Força'},
  {id:'cacador_rec',nome:'Caçador de Recompensas',salv:'Espírito',pericias:'Acrobacia, Atletismo, Furtividade, Intuição, Percepção, Investigação, Sobrenatural, Tecnologia',talento:'Diálogo Enfurecedor',ava:'Força'},
  {id:'cozinheiro',nome:'Cozinheiro',salv:'Sabedoria',pericias:'Intuição, Investigação, Natureza, Percepção, Prestidigitação, Sobrevivência',talento:'Cozinheiro Habilidoso',ava:'Sabedoria'},
  {id:'detetive',nome:'Detetive',salv:'Sabedoria',pericias:'Atletismo, Enganação, Furtividade, Intuição, Investigação, Percepção, Persuasão, Tecnologia',talento:'Detalhista',ava:'Sabedoria'},
  {id:'engenheiro',nome:'Engenheiro',salv:'Sabedoria',pericias:'Ciência, História, Investigação, Natureza, Percepção, Sobrevivência, Tecnologia',talento:'Conhecimento Avançado',ava:'Sabedoria'},
  {id:'estudioso',nome:'Estudioso',salv:'Sabedoria',pericias:'Atuação, História, Intuição, Investigação, Percepção, Persuasão, Sobrenatural, Tecnologia',talento:'Iniciado em História',ava:'Sabedoria'},
  {id:'explorador',nome:'Explorador',salv:'Constituição',pericias:'Atletismo, Acrobacia, Furtividade, Intuição, Percepção, Sobrevivência, Natureza',talento:'Desbravador',ava:'Constituição'},
  {id:'hacker',nome:'Hacker',salv:'Sabedoria',pericias:'Ciência, Enganação, Furtividade, História, Investigação, Percepção, Tecnologia',talento:'Conhecimento Avançado',ava:'Sabedoria'},
  {id:'herdeiro',nome:'Herdeiro',salv:'Presença',pericias:'Atuação, Enganação, História, Intimidação, Percepção, Persuasão',talento:'Eloquente',ava:'Presença'},
  {id:'ladrao',nome:'Ladrão',salv:'Agilidade',pericias:'Acrobacia, Enganação, Furtividade, Intuição, Percepção, Prestidigitação, Tecnologia',talento:'Vigarista',ava:'Agilidade'},
  {id:'lutador',nome:'Lutador Profissional',salv:'Constituição',pericias:'Atletismo, Acrobacia, Atuação, Intimidação, Intuição, Persuasão, Sobrevivência, Tecnologia',talento:'Corpo Vigoroso',ava:'Constituição'},
  {id:'matador',nome:'Matador de Aluguel',salv:'Agilidade',pericias:'Atletismo, Acrobacia, Enganação, Furtividade, Intuição, Percepção, Sobrevivência, Tecnologia',talento:'Aura Assassina',ava:'Agilidade'},
  {id:'musico',nome:'Músico',salv:'Presença',pericias:'Acrobacia, Atuação, Enganação, História, Percepção, Persuasão, Prestidigitação, Sorte',talento:'Musicista',ava:'Presença'},
  {id:'orfao',nome:'Órfão',salv:'Espírito',pericias:'Atletismo, Acrobacia, Furtividade, Intimidação, Intuição, Percepção, Sobrevivência',talento:'Sobrevivente',ava:'Espírito'},
  {id:'pescador',nome:'Pescador',salv:'Constituição',pericias:'Atletismo, Natureza, Percepção, Sobrevivência',talento:'Pulmão de Aço',ava:'Constituição'},
  {id:'soldado',nome:'Soldado',salv:'Constituição',pericias:'Atletismo, Acrobacia, Furtividade, Intimidação, Percepção, Provocação, Prestidigitação, Tecnologia',talento:'Perito em Armas de Fogo',ava:'Agilidade'},
  {id:'vagabundo',nome:'Vagabundo',salv:'Constituição',pericias:'Atletismo, Acrobacia, Enganação, Furtividade, Intimidação, Percepção, Sobrevivência, Sorte',talento:'Sortudo',ava:'Constituição'}
],

atributos: [
  {id:'for',nome:'Força',abr:'FOR',pericias:['Atletismo']},
  {id:'agi',nome:'Agilidade',abr:'AGI',pericias:['Acrobacia','Furtividade','Pilotagem','Prestidigitação']},
  {id:'con',nome:'Constituição',abr:'CON',pericias:[]},
  {id:'sab',nome:'Sabedoria',abr:'SAB',pericias:['Ciência','História','Investigação','Medicina','Natureza','Sobrevivência','Tecnologia']},
  {id:'pre',nome:'Presença',abr:'PRE',pericias:['Atuação','Enganação','Intimidação','Persuasão','Provocação']},
  {id:'esp',nome:'Espírito',abr:'ESP',pericias:['Nen','Intuição','Percepção','Sobrenatural','Sorte']}
],

// Bônus de proficiência por nível
profBonus: {1:2,2:2,3:2,4:2,5:3,6:3,7:3,8:3,9:4,10:4,11:4,12:4,13:5,14:5,15:5,16:5,17:6,18:6,19:6,20:6,21:7,22:7,23:7,24:7,25:8,26:8,27:8,28:8,29:9,30:9},

// Pontos de Nen por nível: 6 iniciais + 6/nível
pnPorNivel: n => 6 * n,

// Aura base por nível: 20 base
auraBase: 20,

// Dados de aura: 2 no nível 1 + 2 por nível (todos d4 base, evoluem com proficiência)
dadosAura: n => 2 + (n - 1) * 2,

// Calcular PV máximo por média
calcPVMedia: (cat, nivel, modCon) => {
  const c = GAME.categorias.find(x=>x.id===cat);
  if(!c) return 10;
  return c.pvBase + modCon + (nivel-1) * (c.pvMed + modCon);
},

// Calcular PV máximo por rolagem (retorna o mesmo que média como fallback)
calcPVMax: (cat, nivel, modCon, rolagemExtra) => {
  const c = GAME.categorias.find(x=>x.id===cat);
  if(!c) return 10;
  return c.pvBase + modCon + (nivel-1) * (c.pvMed + modCon) + (rolagemExtra||0);
},

exaustaoEfeitos: [
  {nv:0,desc:'Nenhum efeito'},
  {nv:1,desc:'-2 no d20, -1.5m deslocamento'},
  {nv:2,desc:'-4 no d20, -3m deslocamento'},
  {nv:3,desc:'-6 no d20, -4.5m deslocamento'},
  {nv:4,desc:'-8 no d20, -6m deslocamento'},
  {nv:5,desc:'-10 no d20, -7.5m deslocamento'},
  {nv:6,desc:'Aura Esgotada, -9m deslocamento'},
  {nv:7,desc:'Morte'}
],

classesHunter: ['Arqueólogo','Botânico','Caça Talentos','Criminal','Gourmet','Jackpot','Lista Negra','Marítimo','Médico','Musical','Selvagem','Técnico','Tóxico','Sem Classe'],

caminhos: {
  aprimorador:['Aprimorador Físico','Aprimorador Mental','Aprimorador Externo'],
  emissor:['Emissor de Combate','Emissor de Teletransporte','Controlador'],
  transmutador:['Transmutador Traiçoeiro','Transmutador Elemental'],
  conjurador:['Conjurador de Batalha','Conjurador Dimensional','Conjurador Bélico','Invocador'],
  manipulador:['Manipulador Bélico','Manipulador Físico','Manipulador Restrito','Marionetista'],
  especialista:['Especialista Adaptativo','Colecionador']
}
};
