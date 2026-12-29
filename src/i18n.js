/* i18n.js: menu language. English strings are the keys; a missing translation falls back to English. */

/** Menu language in effect: 'auto' follows Twitch's interface language (<html lang>), then the browser's. */
TF.lang = function lang() {
  if (TF.settings.language !== 'auto') return TF.settings.language;
  return /^pt\b/i.test(document.documentElement?.lang || navigator.language) ? 'pt' : 'en';
};

TF.t = (text) => (TF.lang() === 'pt' && TF.PT[text]) || text;

TF.PT = Object.freeze({
  // Sections and groups
  'Hide': 'Ocultar', 'Behavior': 'Comportamento', 'Chat': 'Chat', 'Look': 'Aparência', 'Block': 'Bloquear', 'Channels': 'Canais',
  'Menu': 'Menu', 'Presets': 'Predefinições', 'Home and browse': 'Início e Procurar', 'Following page': 'Página Seguindo',
  'Sidebar and top bar': 'Barra lateral e superior', 'Channel and player': 'Canal e player',
  // Quick view
  'Hide in home and browse': 'Ocultar no Início e em Procurar', 'Hide in sidebar and top bar': 'Ocultar nas barras lateral e superior',
  'Hide in channel, player and chat': 'Ocultar no canal, player e chat', '1 hidden': '1 oculto', '{n} hidden': '{n} ocultos',
  // Home and browse
  'Whole front page': 'Página inicial inteira', 'Everything below the top bar on twitch.tv/': 'Tudo abaixo da barra superior em twitch.tv/',
  'Featured stream carousel': 'Carrossel de transmissões em destaque',
  'Recommended streams': 'Transmissões recomendadas', 'Live recs': 'Lives sugeridas', 'Recommended live channels': 'Canais ao vivo recomendados',
  '"Live channels we think you’ll like" and similar rows': '"Canais ao vivo que achamos que você vai gostar" e linhas parecidas',
  'Category recs': 'Categorias sugeridas', 'Recommended categories': 'Categorias recomendadas',
  '"Categories we think you’ll like"': '"Categorias que achamos que você vai gostar"',
  'Continue watching': 'Continuar vendo', 'Past broadcasts and highlights rows': 'Linhas de transmissões passadas e destaques',
  'Clips': 'Clipes', 'Clip rows': 'Linhas de clipes', 'Browse tab': 'Aba Procurar',
  'Viewer counts': 'Contagem de espectadores', 'Sidebar, stream cards and channel pages': 'Barra lateral, cartões e páginas de canal',
  // Following page
  'Following stories': 'Stories', 'Stories on the Following page': 'Stories na página Seguindo',
  'Following page recommendations': 'Recomendações na página Seguindo', 'Following recs': 'Recomendados', 'Recommended channels on the Following page': 'Canais recomendados na página Seguindo',
  'Following videos': 'Continuar vendo', 'Continue watching on the Following page': 'Continuar assistindo na página Seguindo',
  // Sidebar and top bar
  'Whole sidebar': 'Barra lateral inteira', 'Recommended channels': 'Canais recomendados',
  'Your followed channels stay': 'Os canais que você segue continuam', 'Stories': 'Stories',
  'Offline follows': 'Seguidos offline', 'Offline followed channels': 'Canais seguidos offline',
  '"For you" sidebar title': 'Título "Para você" da barra lateral',
  'The collapse arrow stays': 'A seta de recolher continua', 'Prime Gaming loot': 'Recompensas do Prime Gaming',
  'Get Bits buttons (diamond icon)': 'Botões de obter Bits (ícone de diamante)',
  'Top bar and the bits button in chat': 'Barra superior e o botão de bits no chat',
  'Whispers (private messages)': 'Sussurros (mensagens privadas)', 'Notifications inbox': 'Caixa de notificações',
  'Promotions': 'Promoções', 'Prime, Bits, Turbo': 'Prime, Bits, Turbo', 'Turbo offers': 'Ofertas do Turbo',
  'Discounts and the Turbo or "Get Ad-Free" button in the top bar': 'Descontos e o botão do Turbo ou "sem anúncios" na barra superior',
  // Channel and player
  'Extensions over the player': 'Extensões sobre o player', 'Extension overlays': 'Sobreposições de extensões',
  'Panels and overlays drawn over the player': 'Painéis e sobreposições desenhados sobre o player',
  'About and channel panels': 'Sobre e painéis do canal',
  'Everything under the stream info on a channel page': 'Tudo abaixo das informações da transmissão na página do canal',
  'Gift and cheer leaderboards': 'Rankings de presentes e cheers',
  'Gift sub buttons': 'Botões de presentear inscrição',
  'Celebration effects': 'Efeitos de celebração', 'Full-screen animations and seasonal banners': 'Animações em tela cheia e banners sazonais',
  'Sale banners': 'Banners de promoção',
  'Gift sub sales and leaderboards above chat and on channel pages': 'Promoções de inscrições e rankings acima do chat e nas páginas de canal',
  // Chat hides
  'Chat messages': 'Mensagens do chat',
  'The message box stays, so you can still talk': 'A caixa de mensagem continua, então você ainda pode conversar',
  'Hype train, poll and drop banners': 'Avisos de hype train, enquetes e drops', 'Highlight banners': 'Avisos de destaque',
  'Highlights stacked above chat, predictions included': 'Destaques empilhados acima do chat, incluindo palpites',
  'Pinned Hype Chats and recent events': 'Hype Chats fixados e eventos recentes',
  // Behavior
  'Opening twitch.tv goes to': 'Ao abrir twitch.tv, ir para', 'Front page': 'Página inicial', 'Following': 'Seguindo', 'Browse': 'Procurar',
  'Sort categories by': 'Ordenar categorias por',
  'Default order of live channels in a category; Twitch’s menu still changes it': 'Ordem padrão dos canais ao vivo em uma categoria; o menu da Twitch ainda pode mudá-la',
  'Twitch': 'Twitch', 'For you': 'Para você', 'Most viewers': 'Mais espectadores', 'Fewest': 'Menos', 'Newest': 'Recentes',
  'Stop autoplay': 'Sem autoplay', 'Stop front-page autoplay': 'Impedir reprodução automática na página inicial',
  'Featured streams play only when you press play': 'Transmissões em destaque só tocam quando você aperta o play',
  'Theatre mode by default': 'Modo teatro por padrão',
  'Channels and past broadcasts, once per visit; leaving it sticks': 'Canais e transmissões passadas, uma vez por visita; se você sair, ele não volta',
  'Volume with the mouse wheel': 'Volume com a roda do mouse', 'Scroll over the player': 'Role sobre o player',
  'Off': 'Desligado', 'On': 'Ligado', 'Wheel': 'Roda', 'Shift + wheel': 'Shift + roda',
  'Auto-expand followed channels': 'Expandir canais seguidos automaticamente', 'Expand follows': 'Expandir seguidos', 'Expand followed channels': 'Expandir canais seguidos',
  'Opens "Show More" until every live channel is listed': 'Abre "Mostrar mais" até listar todos os canais ao vivo',
  'Block raids': 'Bloquear raids', 'Don’t follow raids': 'Não seguir raids',
  'Returns to the channel you were watching when it raids another one': 'Volta ao canal que você assistia quando ele faz uma raid em outro',
  'Skip the mature content warning': 'Pular o aviso de conteúdo adulto',
  'Clicks "Start Watching" for you': 'Clica em "Começar a assistir" por você',
  'Claim bonus': 'Coletar bônus', 'Auto-claim channel points bonus': 'Coletar o bônus de pontos do canal automaticamente',
  // Chat and look
  'Chat width': 'Largura do chat', 'Chat text size': 'Tamanho do texto do chat', 'Default': 'Padrão', 'Small': 'Pequeno', 'Large': 'Grande', 'Huge': 'Enorme',
  'Minimal top bar': 'Barra superior mínima',
  'Slides away; hover the top edge to bring it back': 'Ela se esconde; passe o mouse no topo para trazê-la de volta',
  'Font': 'Fonte', 'System': 'Sistema', 'Arial': 'Arial', 'Square avatars': 'Avatares quadrados', 'Reduce animations': 'Reduzir animações',
  'Menus and pages switch instantly; the player is untouched': 'Menus e páginas trocam na hora; o player não muda',
  'Custom CSS': 'CSS personalizado',
  'Added after UnTwitch’s own styles. Only paste CSS you trust': 'Aplicado depois dos estilos do UnTwitch. Cole apenas CSS em que você confia',
  // Block
  'Blocked categories': 'Categorias bloqueadas', 'Hidden from Browse and the front page': 'Ocultas em Procurar e na página inicial',
  'Blocked channels': 'Canais bloqueados', 'Not blocked on Twitch itself, only hidden for you': 'Não são bloqueados na Twitch, apenas ocultos para você',
  'Blocked tags': 'Tags bloqueadas', 'As shown on stream cards': 'Como aparecem nos cartões das transmissões',
  'Add and press Enter, for example': 'Digite e aperte Enter, por exemplo', 'Remove': 'Remover',
  // Channels
  'Settings for one channel': 'Configurações de um canal',
  'Override the general settings where you want something different': 'Substituem as configurações gerais onde você quiser algo diferente',
  'General': 'Geral', 'No channel open': 'Nenhum canal aberto',
  'Open a channel to give it its own settings.': 'Abra um canal para dar a ele configurações próprias.',
  'Channels with their own settings': 'Canais com configurações próprias', 'settings removed.': 'configurações removidas.',
  // Menu
  'Menu theme': 'Tema do menu', 'Auto': 'Automático', 'Light': 'Claro', 'Dark': 'Escuro',
  'Menu button in the top bar': 'Botão do menu na barra superior',
  'Floating menu button': 'Botão flutuante do menu',
  'In the bottom left corner of every page, also in theatre mode': 'No canto inferior esquerdo de todas as páginas, também no modo teatro',
  'The keyboard shortcut and toolbar button always open this menu': 'O atalho de teclado e o botão da extensão sempre abrem este menu',
  'Keyboard shortcut': 'Atalho de teclado',
  'Click, then press Ctrl, Alt or Meta with a letter or number, or a function key': 'Clique e aperte Ctrl, Alt ou Meta com uma letra ou número, ou uma tecla de função',
  'Press keys…': 'Aperte as teclas…', 'Menu language': 'Idioma do menu', 'English': 'English', 'Português': 'Português',
  'Export settings': 'Exportar', 'Import settings': 'Importar', 'Settings imported.': 'Configurações importadas.',
  'That file is not an UnTwitch backup.': 'Este arquivo não é um backup do UnTwitch.',
  'Undo': 'Desfazer', 'Reset this section': 'Redefinir esta seção', 'Section reset.': 'Seção redefinida.',
  'Reset everything': 'Redefinir tudo', 'All settings reset.': 'Todas as configurações foram redefinidas.',
  'All settings': 'Todas as opções', 'Settings': 'Configurações', 'Search': 'Buscar', 'Search settings': 'Buscar opções',
  'Back (Esc)': 'Voltar (Esc)', 'Back': 'Voltar', 'Close': 'Fechar', 'Categories': 'Categorias', 'No settings match': 'Nenhuma opção corresponde a',
  // Presets
  'Twitch default': 'Padrão da Twitch', 'Show everything Twitch shows.': 'Mostra tudo o que a Twitch mostra.',
  'Balanced': 'Equilibrado', 'No recommendations or upsells. Everything you follow stays.': 'Sem recomendações nem ofertas. Tudo o que você segue continua.',
  'Focus': 'Foco', 'Only what you came for: no front page, counts or overlays.': 'Só o que você veio ver: sem página inicial, contagens ou sobreposições.',
  'Preset applied.': 'Predefinição aplicada.',
  'One click sets how much Twitch shows. Behavior, chat size, look and menu settings stay as they are.':
    'Um clique define quanto a Twitch mostra. Comportamento, tamanho do chat, aparência e menu continuam como estão.',
  'Front page hidden.': 'Página inicial oculta.',
});
