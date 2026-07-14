/**
 * GET /api/bonjour
 * Si le paramètre de requête "nom" est fourni -> "Bonjour <nom> !"
 * Sinon -> "Bonjour !"
 */
const direBonjour = (req, res) => {
  const { nom } = req.query;

  if (nom) {
    return res.status(200).json({ message: `Bonjour ${nom} !` });
  }

  return res.status(200).json({ message: 'Bonjour !' });
};

module.exports = { direBonjour };
