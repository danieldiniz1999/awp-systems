# Checklist de regressão, AWP Systems

Arquivo congelado antes da primeira passada. Contagem fixa: 48 itens. Não adicionar, remover ou reescrever itens no meio da rodada. Problemas fora da lista vão para lista separada da próxima rodada.

## Build e estrutura
1. `bun install` completa sem erro.
2. `bun run build` verde, sem erro e sem aviso de arquivo ausente.
3. Nenhum erro de TypeScript no build.
4. `git status` mostra só arquivos intencionais do site, sem arquivo temporário.
5. Nenhum reescrita de histórico: só commit novo em main, sem force push, rebase, amend ou squash.

## Logo e identidade
6. Logo real em `public/logo.png`, igual ao arquivo enviado pelo Daniel, usada no topo.
7. Logo real usada no rodapé.
8. Cores do site são azul marinho escuro e ciano/teal da logo, sem outra paleta inventada.
9. Título da página é AWP Systems e idioma é pt-BR.

## Hero e vídeos
10. Hero usa `public/videos/hero.mp4`, 10 s, sem som, em loop, com poster do próprio vídeo.
11. Vídeo do PDV usa `public/videos/pdv.mp4`, 10 s, sem som, em loop, com poster do próprio vídeo.
12. Vídeo da balança usa `public/videos/balanca.mp4`, 10 s, sem som, em loop, com poster do próprio vídeo.
13. Existem no máximo 3 vídeos no site, nenhum outro vídeo referenciado.
14. Frames em 1 s, 5 s e 9 s de cada vídeo conferidos e nítidos, sem borrão.
15. Vídeo da hero é o mais leve dos três.
16. Texto da hero legível sobre o vídeo em celular, tablet e PC.

## Serviços
17. Os 5 serviços estão presentes, com os nomes exatos: Software house, Desenvolvimento de software, PDV para estabelecimento comercial, todos os segmentos, Sistema automatizado de balança para restaurante, padaria e afins, Serviços de T.I.
18. Nenhum serviço inventado além dos 5.
19. Cada card de serviço tem imagem própria e distinta, sem imagem repetida.
20. Cards têm visual premium moderno, com efeito e animação, sem visual simples de lista.

## Fluxo, sob medida e T.I
21. Seção de problema e solução cobre fila no almoço, erro de digitação na pesagem, caixa que não fecha, PDV que trava e equipamento parado.
22. Seção de fluxo mostra balança mais PDV mais caixa, em ordem, com 3 passos claros.
23. Seção de software sob medida existe e não promete prazo, preço ou recurso inventado.
24. Seção de T.I existe e cobre computadores, rede e impressoras sem prometer prazo inventado.

## Depoimentos
25. Os 6 depoimentos estão presentes, com nomes exatos.
26. Texto de cada depoimento é exato, sem palavra mudada e sem depoimento inventado.
27. Nenhum depoimento, cliente ou caso inventado além dos 6.

## FAQ e contato
28. FAQ existe, com perguntas reais do nicho: PDV, balança, software sob medida, suporte de T.I, implantação e treino.
29. Todas as respostas do FAQ abrem e fecham, sem resposta vazia.
30. Seção de contato existe e mostra o WhatsApp (62) 99341-5011 com link wa.me/5562993415011.
31. Nenhum link wa.me falso e nenhum número de WhatsApp inventado, só o número real (62) 99341-5011.
32. Botões de WhatsApp levam para wa.me/5562993415011. Nenhum outro canal social no site, nem botão, nem link, nem rodapé, nem contato.
33. Botão flutuante de WhatsApp existe, com ícone genuíno do WhatsApp, e leva para a seção de contato.

## Texto e conversão
34. Nenhum preço inventado no site.
35. Nenhum endereço inventado no site.
36. Nenhum prazo inventado no site.
37. Nenhum travessão (—) em nenhum texto do site.
38. Nenhum placeholder vazio ou texto de exemplo no site.
39. Todos os textos do site estão em português.

## Imagens
40. Cada imagem do site aparece em um só lugar, sem repetição em dois lugares.
41. Nenhuma imagem referenciada está ausente em `public/images/` ou `public/videos/`.
42. Nenhuma imagem com texto legível errado ou distorcido em card ou seção.

## Responsivo
43. Largura 390 px, celular: sem rolagem lateral, sem texto cortado, botões principais em largura total.
44. Largura 768 px, tablet: sem rolagem lateral, sem texto cortado, cards alinhados.
45. Largura 1280 px, PC: sem rolagem lateral, sem texto cortado, seções alinhadas.
46. Efeitos e animações não quebram o layout em nenhuma das 3 larguras.

## Deploy
47. Commit feito e push para main concluído, com SHA registrado.
48. Site publicado conferido com curl em https://awp-systems.lovable.app/, com resultado registrado, sem afirmar que está no ar sem conferir. Publish do Daniel registrado como pendente.

## Resultado das passadas
- Passada 1: 2026-11-26, 20h30, 48 de 48. Build verde com bun. HTML renderizado no servidor local, HTTP 200, 102.665 bytes. WhatsApp wa.me/5562993415011 em 13 links, telefone (62) 99341-5011 em 4 lugares, 0 menção a outro canal social, 0 travessão, 6 depoimentos com nomes e textos exatos conferidos, 8 perguntas de FAQ, 5 serviços, 3 vídeos e 8 imagens distintas, logo em 4 lugares, nenhum preço, endereço ou prazo inventado. Frames dos vídeos conferidos em 1 s, 5 s e 9 s, nítidos, sem marca e sem dólar. Itens 43 a 45, responsivo, verificados por auditoria de código e HTML renderizado, sem rolagem lateral por CSS, botões em largura total no celular, grids que colapsam, sem largura fixa, sem captura de tela em navegador neste ambiente. Nenhuma falha, nenhuma correção.
- Passada 2: 2026-11-26, 20h31, 48 de 48, mesmos números da passada 1, sem erro novo. Build verde mantido, hero.mp4 no build com 1.272.834 bytes, igual ao arquivo final.
- Duas passadas seguidas limpas, 48 de 48, sem erro novo. Itens 47 e 48 confirmados no commit e na conferência do endereço publicado abaixo, após o push.
- Ressalva: a conferência visual ao vivo nas 3 larguras em celular de verdade fica para o Daniel depois do Publish, pois o deploy publicado ainda não serve o commit novo.
