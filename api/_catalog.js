// Catalogue de prix côté serveur — source de vérité unique pour les paiements.
// Ne jamais faire confiance à un prix envoyé par le client : toujours recalculer ici.

// ---- Modèles de la collection (prix fixe par nom de produit) ----
const COLLECTION_CATALOG = {
  'SeikoJust Acier Jubilee': 219,
  'SeikoJust Acier Jubilee Violet': 219,
  'SeikoJust Acier Jubilee Vert': 219,
  'SeikoJust Acier Jubilee Bleu': 219,
  'SeikoJust Acier Jubilee Argent': 219,
  'SeikoJust Acier Jubilee Ice Blue': 219,
  'SeikoJust Acier Jubilee Olive': 219,
  'SeikoJust Acier Jubilee Rose': 219,
  'SeikoJust Acier Jubilee Arabic Rose': 219,
  'SeikoJust Acier Jubilee Arabic Ice Blue': 219,
  'SeikoJust Acier Jubilee Arabic Olive': 219,
  'SeikoJust Acier Jubilee Arabic Noir': 219,
  'SeikoJust Acier Jubilee Arabic Argent': 219,
  'SeikoJust Acier Président Arabic Argent': 219,
  'SeikoJust Or Jubilee Noir': 219,
  'SeikoJust Or Jubilee Champagne': 219,
  'SeikoJust Or Jubilee Or': 219,
  'SeikoJust Or Jubilee Arabic Argent': 219,
  'SeikoJust Acier Or Jubilee Argent': 219,
  'SeikoJust Acier Or Jubilee Champagne': 219,
  'SeikoJust Acier Or Jubilee Or': 219,
  'SeikoJust Acier Or Jubilee Bleu': 219,
  'SeikoJust Acier Or Jubilee Arabic Argent': 219,
  'SeikoJust Acier Or Rose Jubilee Brun': 219,
  'SeikoJust Acier Or Rose Jubilee Roman Brun': 219,
  'SeikoJust Acier Or Rose Jubilee Arabic Brun': 219,
  'SeikoJust Or Rose Jubilee Brun': 219,
  'SeikoJust Or Rose Jubilee Arabic Rouge': 219,
  'SeikoJust Or Rose President Brun': 219,
  'SeikoJust Or Rose President Arabic Brun': 219,
  'SeikoJust Acier Jubilee Wimbledon Gris': 219,
  'SeikoJust Acier Or President Wimbledon Gris': 219,
  'SeikoJust Acier Jubilee Wimbledon Blanc': 219,
  'SeikoJust Acier Jubilee Wimbledon Bleu Glacier': 219,
  'SeikoJust Acier Jubilee Wimbledon Noir': 219,
  'SeikoJust Or Jubilee Wimbledon Gris': 219,
  'SeikoJust Acier Or Oyster Wimbledon Gris': 219,
  'SeikoJust Acier Or Rose Jubilee Wimbledon Gris': 219,
  'SeikoJust Or President Wimbledon Gris': 219,
  'SeikoJust Acier Or Jubilee Wimbledon Gris': 219,
  'Seiko Oak Acier Noir': 219,
  'Seiko Oak Acier Ice Blue': 219,
  'Seiko Oak Acier Squelette Noir': 219,
  'Seiko Oak Acier Teal': 219,
  'Seiko Oak Acier Bleu': 219,
  'Seiko Oak Or Rose Noir': 219,
  'Seiko Oak Acier Vert': 219,
  'Seiko Oak Or Gris': 219,
  'Seiko Oak Acier Olive': 219,
  'Seiko Oak Or Blanc': 219,
  'Seiko Oak Acier Blanc': 219,
  'Seiko Oak Chrono · Acier Noir': 209,
  'Seiko Oak Chrono · Acier Bleu Nuit': 209,
  'Seiko Oak Chrono · Acier Vert': 209,
  'Seiko Oak Chrono · Blanc Panda': 209,
  'Seiko Oak Chrono · Or Rose Bleu': 209,
  'Seiko Oak Chrono · Or Rose Noir': 209,
  'Seiko Oak Chrono · Acier Blanc': 209,
  'Seiko Oak Chrono · Or Rose Vert': 209,
  'gmtS Jubilee Acier Or Vert': 320,
  'gmtS Oyster Acier Or Noir': 320,
  'gmtS Jubilee Acier Or Noir': 320,
  'gmtS Oyster Acier Or Gris': 320,
  'gmtS Jubilee Acier Or Rose': 320,
  'gmtS Oyster Acier Or Rose': 320,
  'gmtS Oyster Noir': 320,
  'gmtS Jubilee Or Rose': 320,
  'gmtS Oyster Or Rose': 320,
  'SeikoSub Or Noir': 219,
  'SeikoSub Or Bleu': 219,
  'SeikoSub Acier Or Noir': 219,
  'SeikoSub Acier Or Bleu': 219,
  'SeikoSub Bicolore': 219,
  'SeikoSub Jubilee Sprite': 219,
  'SeikoSub Oyster Batman': 219,
  'SeikoSub Oyster Noir': 219,
  'SeikoSub Oyster Bleu': 219,
  'SeikoSub Oyster Vert': 219,
  'SeikoSub Or Rose Bleu': 219,
  'SeikoSub Or Rose Noir': 219,
  'SeikoSub Acier Or Rose Bleu': 219,
  'SeikoSub Acier Or Rose Noir': 219,
  'Seikona Acier Noir Arabic': 209,
  'Seikona Acier Blanc Arabic': 209,
  'Seikona Acier Noir Or Rose': 209,
  'Seikona Acier Bleu Glacier Brun Arabic': 209,
  'Seikona Acier Argent Panda': 209,
  'Seikona Acier Bleu Glacier': 209,
  'Seikona Acier Noir Bleu Glacier': 209,
  'Seikona Acier Bleu': 209,
  'Seikona Acier Noir Carbon': 209,
  'Seikona Acier Vert': 209,
  'Seikona Acier Noir': 209,
  'Seikona Acier Blanc': 209,
  'Seikona Acier Noir Rainbow': 209,
  'Seikona Or Noir': 209,
  'Seikona Or Champagne': 209,
  'Seikona Or Champagne Lunette Noire': 209,
  'Seikona Or Vert': 209,
  'Seikona Or Vert Émeraude': 209,
  'Seikona Or Blanc Arabic': 209,
  'Seikona Or Rose Noir': 209,
  'Seikona Or Rose Noir Rainbow': 209,
  'Seikona Acier Or Blanc': 209,
  'Sautilus Acier': 219,
  'Sautilus Acier Tiffany': 219,
  'Sautilus Acier Blanc': 219,
  'Sautilus Acier Bleu': 219,
  'Sautilus Or Rose Brun': 219,
  'Sautilus Acier Vert': 219,
  'Sautilus Chronograph Acier Noir': 209,
  'Sautilus Chronograph Acier Tiffany': 209,
  'Sautilus Chronograph Acier Blanc': 209,
  'Sautilus Chronograph Acier Vert': 209,
  'Sautilus Chronograph Acier Bleu': 209,
  'Sautilus Chronograph Acier Gris': 209,
  'SeikoSantos · Fuck 9-5': 219,
  'SeikoSantos 33mm · Noir': 219,
  'SeikoSantos 33mm · Noir Date': 219,
  'SeikoSantos 33mm · Blanc': 219,
  'SeikoSantos 33mm · Blanc Date': 219,
  'SeikoSantos 33mm · Bleu': 219,
  'SeikoSantos 33mm · Bleu Date': 219,
  'SeikoSantos 33mm · Vert': 219,
  'SeikoSantos 33mm · Vert Date': 219,
  'SeikoSantos 33mm · Gris': 219,
  'SeikoSantos 33mm · Gris Date': 219,
  'SeikoSantos 33mm · Tiffany': 219,
  'SeikoSantos 33mm · Tiffany Date': 219,
  'SeikoSantos 33mm · Bleu Nuit': 219,
  'SeikoSantos 33mm · Bleu Nuit Date': 219,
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
      return 219;
    case 'Seiko Oak':
      return braceletLabel === 'Chronograph' ? 209 : 219;
    case 'Sautilus':
      return 219;
    case 'Seikona':
      return 209;
    case 'gmtS':
      return 320;
    case 'SeikoSub':
      return 219;
    default:
      return null; // modèle inconnu → rejeté par l'appelant
  }
}

module.exports = { COLLECTION_CATALOG, lookupCollectionPrice, getConfiguratorPrice };
