# Divergências e pendências (auditoria de 2026-11-25)

Fonte: https://www.carolinaramospsi.com (Wix). Dados brutos em `_audit/` (HTML, `crawl.json`, capturas).

## Divergências mockup × site real
- **Logo:** o mockup mostra monograma "CR". O logo real é um perfil com borboleta em traço branco + "Carolina Ramos — Psicóloga Clínica", sobre verde sálvia (#9DB193). Logo real extraído com fundo transparente (`assets/logo-*.png`).
- **Título do hero:** vem do mockup, não existe no site original. **Aprovado pelo usuário.** O subtítulo é texto nosso, sem promessa de resultado.
- **Cards "Infância / Adolescência / Famílias":** o site não lista serviços em cards. Usadas só áreas documentadas (infância e adolescência, autismo/ABA, orientação de pais, psicomotricidade relacional).
- **Retrato do mockup:** não usado. Retrato real tem só 313×399 px (ver abaixo).

## Divergências dentro do site original
- **Endereço:** rodapé e contato dizem "Sala 65G"; metadados de Sobre/Contato/Blog dizem "Sala 20" e "Shopping Salinas", CEP 60811-341. Usado "Sala 65G" (texto visível). **Confirmar com a Carolina.**
- **Formação:** a Home resume sem a TCC "CTC VEDA", a página Sobre mim cita. Usada a versão completa de Sobre mim.
- **Avaliação Neuropsicológica:** aparece só nos metadados e no Instagram (@carolinaramosneuropsi), não no texto visível. Não listada como serviço.
- **Google+:** link morto no rodapé original. Omitido.

## Assets
- Retrato: 313×399 px (baixa resolução). Pedir foto original.
- Fotos do consultório: 3 em 768×1024; 2 são capturas de vídeo com barras pretas (aparadas) e baixa qualidade.
- Capturas de reportagens (O Povo, Diário do Nordeste): imagens de tela, não fotos.
- 2 imagens de TV (União Brasil e outra) na página Entrevistas, **sem link nem legenda** no original. Fora da Home. Perguntar do que se trata.

## Datas
- O Povo: 14/11/2017 (derivada da URL). Diário do Nordeste: data não verificada.
- Blog (10 posts): datas exatas vêm do campo datePublished do site original (fuso de Fortaleza); os 10 textos foram extraídos para o blog interno.

## Não verificado
- Formulário de contato do original (campos e destino).
- Lado "Atendemos online": só a frase da página Contato.

## Atualizações (site completo)
- **Atuação:** a página `/atuacao/` não existe no site original. As áreas foram montadas só com o que o site e o blog documentam (infância e adolescência, autismo e ABA, orientação de pais, psicomotricidade relacional, grupos).
- **Artigo "Feliz 2021!":** no site original só há título, data, tags e a descrição "Como começar o ano de 2021 diante das adversidades ocorridas em 2020." Sem corpo de texto.
- **Imagens dos artigos:** vieram do blog original (ilustrações e fotos de banco de imagem, não da Carolina). Os artigos sem imagem no original ficaram sem.
- **Formulário:** o original tinha um formulário Wix sem destino conhecido. O novo abre o WhatsApp com a mensagem pronta.
- **Numeração das listas:** o artigo "10 formas para diminuir a ansiedade" foi formatado como lista numerada; o original usava parágrafos.
- **Hashtags:** mantidas como no original (sem espaços entre palavras).

## Respostas do formulário da cliente (2026-12-03)
Fonte: formulário BRIFIENG, 1 resposta.

**Aplicado:**
- Endereço confirmado: Av. Washington Soares, 909, Sala 65G, Bloco C, Shopping Salinas (divergência "Sala 20" encerrada).
- Serviços: psicoterapia individual para criança, adolescente e adulto (online e presencial) e avaliação neuropsicológica. "Idosos" saiu dos textos (a cliente não listou).
- Formação: especialista em Neuropsicologia (UNIFOR) e especialista em TCC (CTC VEDA, todas as idades). O rótulo "TCC na infância e adolescência" foi removido dos textos de formação e das descrições.
- Botões de WhatsApp (já existia) e de Instagram (novo: flutuante, faixa final e contato).
- Redesign aprovado ("pode ser o mesmo").

**Pendente com a cliente:**
- Qual informação da prévia está errada (ela respondeu apenas "Não"). Quais além de TCC, neuropsicologia, serviços e endereço?
- Nova foto (a atual tem 313×399 px). Opção marcada em "tem fotos": não há texto, confirmar se vai enviar.
- Novas entrevistas para a página Entrevistas (veículo, título, data e link).
- Avaliação neuropsicológica: texto de apresentação (público, etapas, duração) para substituir o texto mínimo atual.
- Formulário de contato: ela pediu só botões de WhatsApp e Instagram; o formulário atual continua na página Contato, decidir se remove.

## Atualização v3 (posicionamento saúde mental)
- **Logo:** substituída pela nova (selo "CR" com borboleta, arquivo IMG_9395 do Drive). Só foi cortada a margem vazia; sem recolorir. Entrada única em `src/data/site.json` → `brand`; trocar o arquivo e esses campos atualiza cabeçalho, rodapé, favicon e apple-touch-icon. Pendente: versão em vetor ou PNG transparente, para uso direto sobre o verde escuro.
- **Foto da Carolina:** nova foto do Drive (recorte 4:5 da selfie vertical), centralizada em `site.json` → `brand.photo`. A foto antiga (313×399) foi retirada do site.
- **Mídia:** 4 reportagens do Diário do Nordeste, com título, veículo e mês/ano conferidos nas próprias páginas (todas citam a Carolina). A reportagem de maio/2025 tem data inconsistente no próprio texto (quarta-feira 23), por isso só mês e ano. Sem imagens de capa: reprodução precisa de autorização do veículo; usada composição tipográfica. Entrevistas de TV: estrutura pronta em `content.imprensa` (`tipo: "video"`), nada publicado sem material confirmado.
- **Textos novos a validar com a Carolina:** seções "A importância da psicoterapia", "Autoconhecimento e autocuidado" e "Como funciona o acompanhamento" (nada sobre duração e valores, que ela precisa informar).
- **Navegação:** Sobre mim · Psicoterapia (/atuacao/) · Abordagem (/abordagem/, nova) · Na mídia · Blog · Contato. Fotos e Psicologia infantil seguem no ar (rodapé), URLs preservadas.
