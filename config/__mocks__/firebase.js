const mockAdd = jest.fn();
const mockGet = jest.fn();
const mockDoc = jest.fn();
const mockUpdate = jest.fn();
const mockDelete = jest.fn();
const mockDocGet = jest.fn();

const doc = {
    get: mockDocGet,
    update: mockUpdate,
    delete: mockDelete,
};
mockDoc.mockReturnValue(doc);


const collection = {
    add: mockAdd,
    get: mockGet,
    doc: mockDoc,
};

const db = {
    collection: jest.fn(() => collection),
};

// Export the mock functions so they can be used in tests
db.mockAdd = mockAdd;
db.mockGet = mockGet;
db.mockDoc = mockDoc;
db.mockUpdate = mockUpdate;
db.mockDelete = mockDelete;
db.mockDocGet = mockDocGet;
db.doc = doc;


module.exports = db;
