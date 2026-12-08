// Catalogue de prix côté serveur — source de vérité unique pour les paiements.
// Ne jamais faire confiance à un prix envoyé par le client : toujours recalculer ici.

// ---- Modèles de la collection (prix fixe par nom de produit) ----
const COLLECTION_CATALOG = {
  'SeikoJust Acier Jubilee': 199,
  'SeikoJust Acier Jubilee Violet': 199,
  'SeikoJust Acier Jubilee Vert': 199,
  'SeikoJust Acier Jubilee Bleu': 199,
  'SeikoJust Acier Jubilee Argent': 199,
  'SeikoJust Acier Jubilee Ice Blue': 199,
  'SeikoJust Acier Jubilee Olive': 199,
  'SeikoJust Acier Jubilee Rose': 199,
  'SeikoJust Acier Jubilee Arabic Rose': 199,
  'SeikoJust Acier Jubilee Arabic Ice Blue': 199,
  'SeikoJust Acier Jubilee Arabic Olive': 199,
  'SeikoJust Acier Jubilee Arabic Noir': 199,
  'SeikoJust Acier Jubilee Arabic Argent': 199,
  'SeikoJust Acier Président Arabic Argent': 199,
  'SeikoJust Or Jubilee Noir': 199,
  'SeikoJust Or Jubilee Champagne': 199,
  'SeikoJust Or Jubilee Or': 199,
  'SeikoJust Or Jubilee Arabic Argent': 199,
  'SeikoJust Acier Or Jubilee Argent': 199,
  'SeikoJust Acier Or Jubilee Champagne': 199,
  'SeikoJust Acier Or Jubilee Or': 199,
  'SeikoJust Acier Or Jubilee Bleu': 199,
  'SeikoJust Acier Or Jubilee Arabic Argent': 199,
  'SeikoJust Acier Or Rose Jubilee Brun': 199,
  'SeikoJust Acier Or Rose Jubilee Roman Brun': 199,
  'SeikoJust Acier Or Rose Jubilee Arabic Brun': 199,
  'SeikoJust Or Rose Jubilee Brun': 199,
  'SeikoJust Or Rose Jubilee Arabic Rouge': 199,
  'SeikoJust Or Rose President Brun': 199,
  'SeikoJust Or Rose President Arabic Brun': 199,
  'SeikoJust Acier Jubilee Wimbledon Gris': 199,
  'SeikoJust Acier Or President Wimbledon Gris': 199,
  'SeikoJust Acier Jubilee Wimbledon Blanc': 199,
  'SeikoJust Acier Jubilee Wimbledon Bleu Glacier': 199,
  'SeikoJust Acier Jubilee Wimbledon Noir': 199,
  'SeikoJust Or Jubilee Wimbledon Gris': 199,
  'SeikoJust Acier Or Oyster Wimbledon Gris': 199,
  'SeikoJust Acier Or Rose Jubilee Wimbledon Gris': 199,
  'SeikoJust Or President Wimbledon Gris': 199,
  'SeikoJust Acier Or Jubilee Wimbledon Gris': 199,
  'Seiko Oak Acier Noir': 199,
  'Seiko Oak Acier Ice Blue': 199,
  'Seiko Oak Acier Squelette Noir': 199,
  'Seiko Oak Acier Teal': 199,
  'Seiko Oak Acier Bleu': 199,
  'Seiko Oak Or Rose Noir': 199,
  'Seiko Oak Acier Vert': 199,
  'Seiko Oak Or Gris': 199,
  'Seiko Oak Acier Olive': 199,
  'Seiko Oak Or Blanc': 199,
  'Seiko Oak Acier Blanc': 199,
  'Seiko Oak Chrono · Acier Noir': 189,
  'Seiko Oak Chrono · Acier Bleu Nuit': 189,
  'Seiko Oak Chrono · Acier Vert': 189,
  'Seiko Oak Chrono · Blanc Panda': 189,
  'Seiko Oak Chrono · Or Rose Bleu': 189,
  'Seiko Oak Chrono · Or Rose Noir': 189,
  'Seiko Oak Chrono · Acier Blanc': 189,
  'Seiko Oak Chrono · Or Rose Vert': 189,
  'gmtS Jubilee Acier Or Vert': 300,
  'gmtS Oyster Acier Or Noir': 300,
  'gmtS Jubilee Acier Or Noir': 300,
  'gmtS Oyster Acier Or Gris': 300,
  'gmtS Jubilee Acier Or Rose': 300,
  'gmtS Oyster Acier Or Rose': 300,
  'gmtS Oyster Noir': 300,
  'gmtS Jubilee Or Rose': 300,
  'gmtS Oyster Or Rose': 300,
  'SeikoSub Or Noir': 199,
  'SeikoSub Or Bleu': 199,
  'SeikoSub Acier Or Noir': 199,
  'SeikoSub Acier Or Bleu': 199,
  'SeikoSub Bicolore': 199,
  'SeikoSub Jubilee Sprite': 199,
  'SeikoSub Oyster Batman': 199,
  'SeikoSub Oyster Noir': 199,
  'SeikoSub Oyster Bleu': 199,
  'SeikoSub Oyster Vert': 199,
  'SeikoSub Or Rose Bleu': 199,
  'SeikoSub Or Rose Noir': 199,
  'SeikoSub Acier Or Rose Bleu': 199,
  'SeikoSub Acier Or Rose Noir': 199,
  'Seikona Acier Noir Arabic': 189,
  'Seikona Acier Blanc Arabic': 189,
  'Seikona Acier Noir Or Rose': 189,
  'Seikona Acier Bleu Glacier Brun Arabic': 189,
  'Seikona Acier Argent Panda': 189,
  'Seikona Acier Bleu Glacier': 189,
  'Seikona Acier Noir Bleu Glacier': 189,
  'Seikona Acier Bleu': 189,
  'Seikona Acier Noir Carbon': 189,
  'Seikona Acier Vert': 189,
  'Seikona Acier Noir': 189,
  'Seikona Acier Blanc': 189,
  'Seikona Acier Noir Rainbow': 189,
  'Seikona Or Noir': 189,
  'Seikona Or Champagne': 189,
  'Seikona Or Champagne Lunette Noire': 189,
  'Seikona Or Vert': 189,
  'Seikona Or Vert Émeraude': 189,
  'Seikona Or Blanc Arabic': 189,
  'Seikona Or Rose Noir': 189,
  'Seikona Or Rose Noir Rainbow': 189,
  'Seikona Acier Or Blanc': 189,
  'Sautilus Acier': 199,
  'Sautilus Acier Tiffany': 199,
  'Sautilus Acier Blanc': 199,
  'Sautilus Acier Bleu': 199,
  'Sautilus Or Rose Brun': 199,
  'Sautilus Acier Vert': 199,
  'Sautilus Chronograph Acier Noir': 189,
  'Sautilus Chronograph Acier Tiffany': 189,
  'Sautilus Chronograph Acier Blanc': 189,
  'Sautilus Chronograph Acier Vert': 189,
  'Sautilus Chronograph Acier Bleu': 189,
  'Sautilus Chronograph Acier Gris': 189,
  'SeikoSantos · Fuck 9-5': 199,
  'SeikoSantos 33mm · Noir': 199,
  'SeikoSantos 33mm · Noir Date': 199,
  'SeikoSantos 33mm · Blanc': 199,
  'SeikoSantos 33mm · Blanc Date': 199,
  'SeikoSantos 33mm · Bleu': 199,
  'SeikoSantos 33mm · Bleu Date': 199,
  'SeikoSantos 33mm · Vert': 199,
  'SeikoSantos 33mm · Vert Date': 199,
  'SeikoSantos 33mm · Gris': 199,
  'SeikoSantos 33mm · Gris Date': 199,
  'SeikoSantos 33mm · Tiffany': 199,
  'SeikoSantos 33mm · Tiffany Date': 199,
  'SeikoSantos 33mm · Bleu Nuit': 199,
  'SeikoSantos 33mm · Bleu Nuit Date': 199,
};

// Les montres "SeikoJust" de la collection ont un nom suffixé par la taille
// (ex: "SeikoJust Acier Jubilee 36mm") mais la taille n'affecte pas le prix.
function lookupCollectionPrice(name) {
  if (COLLECTION_CATALOG[name] !== undefined) return COLLECTION_CATALOG[name];
  const stripped = name.replace(/\s+(36mm|39mm)$/, '');
  if (COLLECTION_CATALOG[stripped] !== undefined) return COLLECTION_CATALOG[stripped];
  return null;
}

// ---- Configurateur : prix fixe par modèle, indépendant de la finition ----
// (Seiko Oak Chronograph = bracelet « Chronograph » dans le configurateur)
function getConfiguratorPrice(modelLabel, finishLabel, braceletLabel) {
  switch (modelLabel) {
    case 'SeikoJust':
      return 199;
    case 'Seiko Oak':
      return braceletLabel === 'Chronograph' ? 189 : 199;
    case 'Sautilus':
      return 199;
    case 'Seikona':
      return 189;
    case 'gmtS':
      return 300;
    case 'SeikoSub':
      return 199;
    default:
      return null; // modèle inconnu → rejeté par l'appelant
  }
}

module.exports = { COLLECTION_CATALOG, lookupCollectionPrice, getConfiguratorPrice };
