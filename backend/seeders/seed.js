const Libro = require('../models/Libro')

const librosIniciales = [
  { Titulo: 'Cien años de soledad',          Autor: 'Gabriel García Márquez', AnioPublicacion: 1967 },
  { Titulo: 'Don Quijote de la Mancha',       Autor: 'Miguel de Cervantes',    AnioPublicacion: 1605 },
  { Titulo: '1984',                           Autor: 'George Orwell',          AnioPublicacion: 1949 },
  { Titulo: 'Orgullo y prejuicio',            Autor: 'Jane Austen',            AnioPublicacion: 1813 },
  { Titulo: 'Matar a un ruiseñor',            Autor: 'Harper Lee',             AnioPublicacion: 1960 },
  { Titulo: 'El gran Gatsby',                 Autor: 'F. Scott Fitzgerald',    AnioPublicacion: 1925 },
  { Titulo: 'Guerra y paz',                   Autor: 'León Tolstói',           AnioPublicacion: 1869 },
  { Titulo: 'Crimen y castigo',               Autor: 'Fiódor Dostoyevski',     AnioPublicacion: 1866 },
  { Titulo: 'El señor de los anillos',        Autor: 'J.R.R. Tolkien',         AnioPublicacion: 1954 },
  { Titulo: 'Harry Potter y la piedra filosofal', Autor: 'J.K. Rowling',       AnioPublicacion: 1997 },
  { Titulo: 'El principito',                  Autor: 'Antoine de Saint-Exupéry', AnioPublicacion: 1943 },
  { Titulo: 'La odisea',                      Autor: 'Homero',                 AnioPublicacion: -800  },
  { Titulo: 'La divina comedia',              Autor: 'Dante Alighieri',        AnioPublicacion: 1320 },
  { Titulo: 'Hamlet',                         Autor: 'William Shakespeare',    AnioPublicacion: 1603 },
  { Titulo: 'Romeo y Julieta',                Autor: 'William Shakespeare',    AnioPublicacion: 1597 },
  { Titulo: 'Moby Dick',                      Autor: 'Herman Melville',        AnioPublicacion: 1851 },
  { Titulo: 'El viejo y el mar',              Autor: 'Ernest Hemingway',       AnioPublicacion: 1952 },
  { Titulo: 'En busca del tiempo perdido',    Autor: 'Marcel Proust',          AnioPublicacion: 1913 },
  { Titulo: 'Ulises',                         Autor: 'James Joyce',            AnioPublicacion: 1922 },
  { Titulo: 'La metamorfosis',                Autor: 'Franz Kafka',            AnioPublicacion: 1915 },
  { Titulo: 'El proceso',                     Autor: 'Franz Kafka',            AnioPublicacion: 1925 },
  { Titulo: 'Brave New World',                Autor: 'Aldous Huxley',          AnioPublicacion: 1932 },
  { Titulo: 'Fahrenheit 451',                 Autor: 'Ray Bradbury',           AnioPublicacion: 1953 },
  { Titulo: 'El aleph',                       Autor: 'Jorge Luis Borges',      AnioPublicacion: 1949 },
  { Titulo: 'Ficciones',                      Autor: 'Jorge Luis Borges',      AnioPublicacion: 1944 },
  { Titulo: 'Rayuela',                        Autor: 'Julio Cortázar',         AnioPublicacion: 1963 },
  { Titulo: 'La casa de los espíritus',       Autor: 'Isabel Allende',         AnioPublicacion: 1982 },
  { Titulo: 'Pedro Páramo',                   Autor: 'Juan Rulfo',             AnioPublicacion: 1955 },
  { Titulo: 'El túnel',                       Autor: 'Ernesto Sabato',         AnioPublicacion: 1948 },
  { Titulo: 'Sobre héroes y tumbas',          Autor: 'Ernesto Sabato',         AnioPublicacion: 1961 },
  { Titulo: 'La vorágine',                    Autor: 'José Eustasio Rivera',   AnioPublicacion: 1924 },
  { Titulo: 'Doña Bárbara',                   Autor: 'Rómulo Gallegos',        AnioPublicacion: 1929 },
  { Titulo: 'Los de abajo',                   Autor: 'Mariano Azuela',         AnioPublicacion: 1915 },
  { Titulo: 'El llano en llamas',             Autor: 'Juan Rulfo',             AnioPublicacion: 1953 },
  { Titulo: 'Conversación en la catedral',    Autor: 'Mario Vargas Llosa',     AnioPublicacion: 1969 },
  { Titulo: 'La ciudad y los perros',         Autor: 'Mario Vargas Llosa',     AnioPublicacion: 1963 },
  { Titulo: 'El amor en los tiempos del cólera', Autor: 'Gabriel García Márquez', AnioPublicacion: 1985 },
  { Titulo: 'Crónica de una muerte anunciada', Autor: 'Gabriel García Márquez', AnioPublicacion: 1981 },
  { Titulo: 'La sombra del viento',           Autor: 'Carlos Ruiz Zafón',      AnioPublicacion: 2001 },
  { Titulo: 'El nombre de la rosa',           Autor: 'Umberto Eco',            AnioPublicacion: 1980 },
]

const seedDatabase = async () => {
  try {
    const count = await Libro.count()
    if (count === 0) {
      await Libro.bulkCreate(librosIniciales)
      console.log(`✅ Base de datos poblada con ${librosIniciales.length} libros iniciales.`)
    } else {
      console.log(`ℹ️  La base de datos ya tiene ${count} libros. Seeding omitido.`)
    }
  } catch (error) {
    console.error('❌ Error al poblar la base de datos:', error)
  }
}

module.exports = seedDatabase
