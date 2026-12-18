const test = require('node:test');
const assert = require('node:assert/strict');

const { Book, EBook } = require('./scripts.js');

// ---------- Тесты для Book ----------
test('Book: конструктор сохраняет title и author', () => {
    const book = new Book('Война и мир', 'Лев Толстой');
    assert.equal(book.title, 'Война и мир');
    assert.equal(book.author, 'Лев Толстой');
});

test('Book: getInfo() возвращает информацию о книге', () => {
    const book = new Book('Война и мир', 'Лев Толстой');
    assert.equal(book.getInfo(), '"Война и мир" — автор: Лев Толстой');
});

test('Book: changeTitle() изменяет название книги', () => {
    const book = new Book('Старое название', 'Автор');
    book.changeTitle('Новое название');
    assert.equal(book.title, 'Новое название');
});

// ---------- Тесты для EBook ----------
test('EBook: наследуется от Book', () => {
    const ebook = new EBook('Книга', 'Автор', 'pdf');
    assert.ok(ebook instanceof Book);
    assert.ok(ebook instanceof EBook);
});

test('EBook: конструктор сохраняет title, author и format', () => {
    const ebook = new EBook('Книга', 'Автор', 'pdf');
    assert.equal(ebook.title, 'Книга');
    assert.equal(ebook.author, 'Автор');
    assert.equal(ebook.format, 'pdf');
});

test('EBook: getFileName() возвращает название с форматом', () => {
    const ebook = new EBook('Война и мир', 'Лев Толстой', 'epub');
    assert.equal(ebook.getFileName(), 'Война и мир.epub');
});

test('EBook: наследует метод getInfo() от Book', () => {
    const ebook = new EBook('Книга', 'Автор', 'fb2');
    assert.equal(ebook.getInfo(), '"Книга" — автор: Автор');
});

test('EBook: наследует метод changeTitle() от Book', () => {
    const ebook = new EBook('Старое', 'Автор', 'pdf');
    ebook.changeTitle('Новое');
    assert.equal(ebook.title, 'Новое');
    assert.equal(ebook.getFileName(), 'Новое.pdf');
});