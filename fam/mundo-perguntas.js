/* Banco de perguntas de Trilhos do Mundo. A primeira opção é a certa; o jogo baralha-as. */
import {fx,tb} from './base.js';
const C={mono:['Monogamia','Cada pessoa só pode ter um cônjuge de cada vez.'],poligi:['Poliginia','Um homem está casado com várias mulheres ao mesmo tempo.'],polian:['Poliandria','Uma mulher está casada com vários homens ao mesmo tempo.'],endo:['Endogamia','Casa-se dentro do próprio grupo.'],exo:['Exogamia','Casa-se fora do próprio grupo.']};
const R={pat:['Residência patrilocal','O casal vai viver com a família do marido ou junto dela.'],mat:['Residência matrilocal','O casal vai viver com a família da mulher ou junto dela.'],neo:['Residência neolocal','O casal monta uma casa nova, separada das duas famílias.']};
const D={pa:['Descendência patrilinear','Conta a linha do pai.'],ma:['Descendência matrilinear','Conta a linha da mãe.'],bi:['Descendência bilateral','Contam os dois lados, o do pai e o da mãe.']};
const P={mi:['Os Minangkabau, de Samatra','São um povo matrilinear da Indonésia.'],mo:['Os Mosuo, da China','Vivem junto ao lago Lugu, no sudoeste da China.'],hi:['Os Himba, da Namíbia','São pastores do norte da Namíbia.'],an:['Os Aymara, dos Andes','Vivem nas montanhas da América do Sul.'],ind:['Os hindus do norte da Índia','Em regra, a descendência é patrilinear e a residência patrilocal.']};
export const PERG=[...tb('Que nome se dá a esta regra? @',C,`
Cada pessoa só pode estar casada com uma pessoa de cada vez.|mono
Um homem pode ter várias mulheres ao mesmo tempo.|poligi
Uma mulher pode ter vários maridos ao mesmo tempo.|polian
Escolhe-se o cônjuge dentro da própria comunidade.|endo
É preciso casar com alguém de outro clã.|exo
Dois irmãos casam com a mesma mulher.|polian|Chama-se poliandria fraterna. Existiu entre tibetanos do Nepal.
Quem é da aldeia casa sempre com gente da aldeia.|endo
Ninguém pode casar com pessoas da sua linhagem.|exo
Quem já é casado só pode casar outra vez depois do divórcio ou da morte do cônjuge.|mono|É a regra da lei portuguesa.`,4),
...tb('Que residência é esta? @',R,`
Depois do casamento, ela muda-se para casa dos pais dele.|pat
Depois do casamento, ele muda-se para casa dos pais dela.|mat
Depois do casamento, os dois alugam uma casa só para eles.|neo
Na mesma casa vivem os avós, os filhos homens, as noras e os netos.|pat
Na mesma casa vivem a avó, as filhas, os genros e os netos.|mat
O casal compra um apartamento noutra cidade, longe das duas famílias.|neo`),
...tb('Que descendência é esta? @',D,`
Os filhos pertencem ao clã da mãe.|ma
Os filhos pertencem ao clã do pai.|pa
Os filhos contam como família tanto os avós maternos como os paternos.|bi
A terra passa de mãe para filha.|ma
A terra passa de pai para filho.|pa
Filhas e filhos herdam do pai e da mãe.|bi`),
...tb('De que povo se fala? @',P,`
A casa grande da família, com telhado em bicos, passa de mãe para filha.|mi|A casa chama-se rumah gadang. Os Minangkabau são matrilineares.
As crianças crescem em casa da mãe e os tios maternos ajudam a criá-las.|mo
Cada pessoa pertence ao clã do pai e também ao clã da mãe.|hi|Chama-se dupla descendência.
Filhas e filhos herdam do pai e da mãe, numa comunidade de montanha.|an|A descendência é bilateral.
A noiva muda-se para a casa da família do marido, onde vivem várias gerações.|ind|É a família conjunta, patrilinear e patrilocal.
O casal não mora junto. Ele visita-a à noite e volta de manhã para casa da mãe dele.|mo|Chamam-lhe casamento ambulante.
O marido vai viver para junto da família da mulher, numa ilha da Indonésia.|mi|A residência tradicional é matrilocal.
São pastores de gado numa região seca de África e um homem pode ter várias mulheres.|hi|A poliginia existe entre os Himba.`,4),
...fx(`
Como é, em regra, a família ocidental de hoje?|Nuclear, monogâmica e neolocal|Alargada, poligínica e patrilocal|Nuclear, poliândrica e matrilocal|Pais e filhos em casa própria, com um só cônjuge de cada vez.
O que quer dizer «neolocal»?|Em casa nova|Em casa da mãe|Em casa do avô|«Neo» significa novo.
O que quer dizer «patrilocal»?|No lugar da família do pai do marido|No lugar onde a mulher nasceu|Numa casa nova|«Patri» vem de pai. O casal vive com a família do marido.
O que quer dizer «matrilinear»?|Pela linha da mãe|Pela linha do pai|Pela linha do tio|«Matri» vem de mãe e «linear» vem de linha.
Poligamia é o nome geral de quê?|Casamento com mais de um cônjuge|Casamento sem filhos|Casamento religioso|Inclui a poliginia e a poliandria.
Qual é a diferença entre poliginia e poliandria?|Quem tem vários cônjuges, o homem ou a mulher|O número de filhos que o casal tem|A idade com que casam|Na poliginia é o homem. Na poliandria é a mulher.
Numa sociedade matrilinear, quem manda é sempre a mulher?|Não. Matrilinear diz por que lado se conta a família|Sim, em todos os casos|Sim, os homens não contam|Entre os Minangkabau, por exemplo, os tios maternos têm um papel importante.
Em Portugal, quem casa estando ainda casado comete um crime. Qual?|Bigamia|Burla|Abandono do lar|Só se pode estar casado com uma pessoa de cada vez.
Em Portugal, desde que ano podem casar duas pessoas do mesmo sexo?|2010|1976|2001|A Lei n.º 9/2010 mudou o Código Civil.
Em Portugal, filhas e filhos herdam dos pais de que maneira?|Em partes iguais|Só herdam os filhos homens|As filhas herdam o dobro|A descendência portuguesa é bilateral e trata todos por igual.
Um irmão e uma irmã minangkabau casam com pessoas de fora do clã. Que regra seguem?|Exogamia|Endogamia|Poliandria|Os Minangkabau casam fora do seu clã materno.
Entre os Minangkabau, a que clã pertence uma criança?|Ao clã da mãe|Ao clã do pai|A nenhum|A descendência é matrilinear.
Entre os Mosuo, em casa de quem crescem as crianças?|Da mãe|Do pai|De uma ama|Crescem com a mãe, a avó e os tios maternos.
Entre os tibetanos do Nepal, para que servia o casamento de vários irmãos com a mesma mulher?|Para não dividir a terra da família|Para ter mais filhos do que os vizinhos|Para mudar de aldeia|Com um só casamento por geração, a terra e os animais ficavam juntos.
Onde fica a ilha de Samatra?|Na Indonésia|Na Namíbia|No Peru|Fica no Sudeste Asiático.
Onde vivem os Himba?|No norte da Namíbia|No sul da Índia|No sudoeste da China|São pastores de uma região seca de África.
Onde vivem os Aymara?|Nos Andes, na América do Sul|No Nepal, nos Himalaias|Em Samatra, no Sudeste Asiático|Sobretudo na Bolívia, no Peru e no Chile.
Onde vivem os Mosuo?|No sudoeste da China|No norte da Namíbia|Na costa da Indonésia|Muitos vivem à volta do lago Lugu.
Numa família nuclear vivem juntos…|pais e filhos|avós, tios, primos e sobrinhos|só irmãos e irmãs|Também se chama família restrita.
Numa família alargada vivem juntos…|várias gerações ou vários ramos|só os pais e um filho|só os irmãos|Por exemplo, avós, pais, tios, netos e primos.
Um homem himba casado com duas mulheres vive em…|poliginia|poliandria|monogamia|Um homem com várias mulheres é poliginia.
Uma mulher casada com três irmãos vive em…|poliandria|poliginia|monogamia|Uma mulher com vários maridos é poliandria.
Entre os hindus do norte da Índia, a linhagem do pai é exogâmica. O que significa?|Não se casa dentro da linhagem|Só se casa dentro da linhagem|Só se casa na aldeia|Exogamia é casar fora do grupo.
Nas aldeias aymara dos Andes casa-se muito dentro da comunidade. Que nome tem isso?|Endogamia|Exogamia|Poliginia|É uma tendência, não uma proibição de casar fora.
Porque é que a família portuguesa se diz bilateral?|Porque contam o lado do pai e o da mãe|Porque tem sempre dois filhos|Porque tem duas casas|Temos avós, tios e primos dos dois lados, com igual valor.
Um casal português vive uns anos com os pais dela e depois muda-se para casa própria. Passou a uma residência…|neolocal|patrilocal|matrilocal|Passou de matrilocal a neolocal.
As regras da família são iguais em todo o mundo?|Não, mudam de sociedade para sociedade|Sim, vêm da natureza|Sim, são as Nações Unidas que as fazem|Cada sociedade organiza o casamento, a casa e a herança à sua maneira.
Qual destas palavras fala do sítio onde o casal vive?|Matrilocal|Matrilinear|Monogâmica|«Local» vem de lugar. «Linear» vem de linha de descendência.
Qual destas palavras fala da linha por onde passa a herança?|Patrilinear|Patrilocal|Poligínica|«Linear» vem de linha. «Local» vem de lugar.
Qual destas palavras fala do número de cônjuges?|Poligamia|Endogamia|Neolocalidade|«Poli» quer dizer muitos.
Qual destas palavras fala do grupo onde se pode procurar cônjuge?|Exogamia|Poliginia|Bilateralidade|«Exo» quer dizer fora. Casa-se fora do grupo.
Duas famílias vivem de maneira diferente da nossa. Como as deve estudar quem quer compreendê-las?|Procurando o sentido das regras delas|Comparando-as com a família certa|Escolhendo a mais avançada|Cada regra faz sentido na sociedade que a criou.
Um clã é…|um grupo que diz descender do mesmo antepassado|um casal com os seus filhos pequenos|uma aldeia pequena|Há clãs pela linha da mãe e clãs pela linha do pai.
Um genro que vai viver para casa da família da mulher segue a residência…|matrilocal|patrilocal|neolocal|O casal fica junto da família da mulher.
Uma nora que vai viver para casa dos sogros segue a residência…|patrilocal|matrilocal|neolocal|O casal fica junto da família do marido.
Em que sociedade é comum o casal ter casa separada da dos pais, logo que pode?|Na portuguesa|Na mosuo|Na hindu do norte da Índia|É a residência neolocal, habitual na família ocidental.
`)];
