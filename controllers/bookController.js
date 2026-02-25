const db = require("../config/firebase");
const booksCollection = db.collection("books");

exports.createBook = async (req, res) => {
  try {
    const data = req.body;
    const docRef = await booksCollection.add(data);
    res.status(201).json({ id: docRef.id, ...data });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Impossible de créer le livre", details: error.message });
  }
};

exports.getAllBooks = async (req, res) => {
  try {
    const snapshot = await booksCollection.get();
    const books = [];
    snapshot.forEach((doc) => {
      books.push({ id: doc.id, ...doc.data() });
    });
    res.status(200).json(books);
  } catch (error) {
    res
      .status(500)
      .json({ error: "Impossible de récupérer les livres", details: error.message });
  }
};

exports.getBookById = async (req, res) => {
  try {
    const { id } = req.params;
    const doc = await booksCollection.doc(id).get();
    if (!doc.exists) {
      return res.status(404).json({ error: "Livre non trouvé" });
    }
    res.status(200).json({ id: doc.id, ...doc.data() });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Impossible de récupérer le livre", details: error.message });
  }
};

exports.updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body;
    const bookRef = booksCollection.doc(id);
    const doc = await bookRef.get();
    if (!doc.exists) {
      return res.status(404).json({ error: "Livre non trouvé" });
    }
    await bookRef.update(data);
    res.status(200).json({ id, ...data });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Impossible de mettre à jour le livre", details: error.message });
  }
};

exports.deleteBook = async (req, res) => {
  try {
    const { id } = req.params;
    const bookRef = booksCollection.doc(id);
    const doc = await bookRef.get();
    if (!doc.exists) {
      return res.status(404).json({ error: "Livre non trouvé" });
    }
    await bookRef.delete();
    res.status(200).json({ message: "Livre supprimé avec succès" });
  } catch (error) {
    res
      .status(500)
      .json({ error: "Impossible de supprimer le livre", details: error.message });
  }
};
