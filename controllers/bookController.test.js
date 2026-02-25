
jest.mock('../config/firebase');

const {
  createBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
} = require("./bookController");

const db = require('../config/firebase');
const { mockAdd, mockGet, mockDoc, mockUpdate, mockDelete, mockDocGet } = db;

const mockResponse = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

describe("Book Controller", () => {
  let res;
  beforeEach(() => {
    res = mockResponse();
    mockAdd.mockClear();
    mockGet.mockClear();
    mockDoc.mockClear();
    mockUpdate.mockClear();
    mockDelete.mockClear();
    mockDocGet.mockClear();
  });

  describe("createBook", () => {
    it("should create a book and return 201", async () => {
      const req = { body: { title: "Test Book", author: "Test Author" } };
      const docRef = { id: "123" };
      mockAdd.mockResolvedValue(docRef);

      await createBook(req, res);

      expect(mockAdd).toHaveBeenCalledWith(req.body);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith({ id: "123", ...req.body });
    });

    it("should return 500 on failure", async () => {
      const req = { body: { title: "Test Book" } };
      const error = new Error("Failed to create");
      mockAdd.mockRejectedValue(error);

      await createBook(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({
        error: "Failed to create book",
        details: error.message,
      });
    });
  });

  describe("getAllBooks", () => {
    it("should return all books and status 200", async () => {
      const books = [
        { id: "1", title: "Book 1" },
        { id: "2", title: "Book 2" },
      ];
      const snapshot = {
        forEach: (callback) => {
          books.forEach((book) => callback({ id: book.id, data: () => ({ title: book.title }) }));
        },
      };
      mockGet.mockResolvedValue(snapshot);

      await getAllBooks({}, res);

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(books);
    });

    it("should return 500 on failure", async () => {
        const error = new Error("Failed to get");
        mockGet.mockRejectedValue(error);

        await getAllBooks({}, res);

        expect(res.status).toHaveBeenCalledWith(500);
        expect(res.json).toHaveBeenCalledWith({
            error: "Failed to retrieve books",
            details: error.message,
        });
    });
  });

  describe("getBookById", () => {
    it("should return a book and status 200 if found", async () => {
        const req = { params: { id: "1" } };
        const book = { title: "Test Book" };
        const doc = { exists: true, id: "1", data: () => book };
        mockDocGet.mockResolvedValue(doc);

        await getBookById(req, res);

        expect(mockDoc).toHaveBeenCalledWith("1");
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({ id: "1", ...book });
    });

    it("should return 404 if book not found", async () => {
        const req = { params: { id: "1" } };
        const doc = { exists: false };
        mockDocGet.mockResolvedValue(doc);

        await getBookById(req, res);

        expect(res.status).toHaveBeenCalledWith(404);
        expect(res.json).toHaveBeenCalledWith({ error: "Book not found" });
    });

    it("should return 500 on failure", async () => {
        const req = { params: { id: "1" } };
        const error = new Error("Failed to retrieve");
        mockDocGet.mockRejectedValue(error);

        await getBookById(req, res);

        expect(res.status).toHaveBeenCalledWith(500);
        expect(res.json).toHaveBeenCalledWith({
            error: "Failed to retrieve book",
            details: error.message,
        });
    });
  });

  describe('updateBook', () => {
    it('should update a book and return 200', async () => {
        const req = { params: { id: '1' }, body: { title: 'Updated Title' } };
        const doc = { exists: true };
        mockDocGet.mockResolvedValue(doc);
        mockUpdate.mockResolvedValue();

        await updateBook(req, res);

        expect(mockDoc).toHaveBeenCalledWith('1');
        expect(mockDocGet).toHaveBeenCalled();
        expect(mockUpdate).toHaveBeenCalledWith(req.body);
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({ id: '1', ...req.body });
    });

    it('should return 404 if book to update is not found', async () => {
        const req = { params: { id: '1' }, body: { title: 'Updated Title' } };
        const doc = { exists: false };
        mockDocGet.mockResolvedValue(doc);

        await updateBook(req, res);

        expect(res.status).toHaveBeenCalledWith(404);
        expect(res.json).toHaveBeenCalledWith({ error: 'Book not found' });
    });

    it('should return 500 on failure', async () => {
        const req = { params: { id: '1' }, body: { title: 'Updated Title' } };
        const error = new Error('Failed to update');
        mockDocGet.mockRejectedValue(error);

        await updateBook(req, res);

        expect(res.status).toHaveBeenCalledWith(500);
        expect(res.json).toHaveBeenCalledWith({
            error: "Failed to update book",
            details: error.message,
        });
    });
  });

  describe('deleteBook', () => {
    it('should delete a book and return 200', async () => {
        const req = { params: { id: '1' } };
        const doc = { exists: true };
        mockDocGet.mockResolvedValue(doc);
        mockDelete.mockResolvedValue();

        await deleteBook(req, res);

        expect(mockDoc).toHaveBeenCalledWith('1');
        expect(mockDocGet).toHaveBeenCalled();
        expect(mockDelete).toHaveBeenCalled();
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({ message: 'Book deleted successfully' });
    });

    it('should return 404 if book to delete is not found', async () => {
        const req = { params: { id: '1' } };
        const doc = { exists: false };
        mockDocGet.mockResolvedValue(doc);

        await deleteBook(req, res);

        expect(res.status).toHaveBeenCalledWith(404);
        expect(res.json).toHaveBeenCalledWith({ error: 'Book not found' });
    });

    it('should return 500 on failure', async () => {
        const req = { params: { id: '1' } };
        const error = new Error('Failed to delete');
        mockDocGet.mockRejectedValue(error);

        await deleteBook(req, res);

        expect(res.status).toHaveBeenCalledWith(500);
        expect(res.json).toHaveBeenCalledWith({
            error: "Failed to delete book",
            details: error.message,
        });
    });
  });
});
