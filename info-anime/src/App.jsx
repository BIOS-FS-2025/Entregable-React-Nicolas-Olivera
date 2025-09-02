import { useState, useEffect } from "react";
import "./App.css";

// Importar componentes
import Navbar from "./components/Navbar";
import HomePage from "./components/HomePage";
import AnimePage from "./components/AnimePage";
import MangasPage from "./components/MangasPage";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";

function App() {
  // --- ESTADOS ANIME ---
  const [animes, setAnimes] = useState([]);
  const [filteredAnimes, setFilteredAnimes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");
  const [sortBy, setSortBy] = useState("rank");
  const [genres, setGenres] = useState([]);
  const [selectedAnime, setSelectedAnime] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // --- ESTADOS MANGA ---
  const [mangas, setMangas] = useState([]);
  const [filteredMangas, setFilteredMangas] = useState([]);
  const [selectedManga, setSelectedManga] = useState(null);

  // Estados de autenticación
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [user, setUser] = useState(null);
  const [registeredUsers, setRegisteredUsers] = useState([]);

  // Estados de navegación
  const [currentSection, setCurrentSection] = useState("inicio");
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  // Estados de favoritos
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);

  // --- ANIME ---
  useEffect(() => {
    // Cargar usuarios registrados desde localStorage
    const savedUsers = localStorage.getItem("animeRegisteredUsers");
    if (savedUsers) {
      setRegisteredUsers(JSON.parse(savedUsers));
    }

    // Verificar si hay un usuario guardado en localStorage
    const savedUser = localStorage.getItem("animeUser");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsAuthenticated(true);
    }

    // Cargar favoritos desde localStorage
    const savedFavorites = localStorage.getItem("animeFavorites");
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }

    if (isAuthenticated && currentSection === "anime") {
      fetchTopAnime();
    }
    if (isAuthenticated && currentSection === "mangas") {
      fetchTopManga();
    }
  }, [isAuthenticated, currentSection]);

  useEffect(() => {
    filterAndSortAnimes();
  }, [animes, searchTerm, selectedGenre, sortBy, showFavorites]);

  // --- MANGA ---
  useEffect(() => {
    filterAndSortMangas();
  }, [mangas, searchTerm, selectedGenre, sortBy, showFavorites]);

  // Función para agregar/quitar de favoritos (compartida)
  const toggleFavorite = (item) => {
    if (!isAuthenticated) {
      setShowLogin(true);
      return;
    }

    const isFav = favorites.some((fav) => fav.mal_id === item.mal_id);

    let newFavorites;
    if (isFav) {
      newFavorites = favorites.filter((fav) => fav.mal_id !== item.mal_id);
    } else {
      newFavorites = [
        ...favorites,
        { ...item, addedAt: new Date().toISOString() },
      ];
    }

    setFavorites(newFavorites);
    localStorage.setItem("animeFavorites", JSON.stringify(newFavorites));
  };

  // Función para verificar si un item está en favoritos (anime o manga)
  const isFavorite = (item) => {
    return favorites.some((fav) => fav.mal_id === item.mal_id);
  };

  // --- FETCH ANIME ---
  const fetchTopAnime = async () => {
    try {
      setLoading(true);
      setError(null);

      // Query GraphQL para AniList
      const query = `
        query {
          Page(page: 1, perPage: 50) {
            media(sort: SCORE_DESC, type: ANIME, status: FINISHED) {
              id
              title {
                romaji
                english
              }
              coverImage {
                large
              }
              bannerImage
              description
              averageScore
              startDate {
                year
              }
              episodes
              status
              format
              genres
              studios {
                nodes {
                  name
                }
              }
            }
          }
        }
      `;

      const response = await fetch("https://graphql.anilist.co", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ query }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.data && data.data.Page && data.data.Page.media) {
        const animesData = data.data.Page.media.map((anime, index) => ({
          mal_id: anime.id,
          rank: index + 1,
          title: anime.title.romaji,
          title_english: anime.title.english,
          images: {
            jpg: {
              large_image_url: anime.coverImage.large,
            },
          },
          synopsis:
            anime.description?.replace(/<[^>]*>/g, "") ||
            "Sinopsis no disponible",
          score: anime.averageScore ? anime.averageScore / 10 : 0,
          year: anime.startDate?.year,
          episodes: anime.episodes,
          status: anime.status,
          type: anime.format,
          genres: anime.genres.map((genre) => ({ name: genre, mal_id: genre })),
          studios:
            anime.studios?.nodes?.map((studio) => ({
              name: studio.name,
              mal_id: studio.name,
            })) || [],
        }));

        setAnimes(animesData);

        // Extraer géneros únicos
        const allGenres = animesData.flatMap((anime) => anime.genres || []);
        const uniqueGenres = allGenres.filter(
          (genre, index, self) =>
            index === self.findIndex((g) => g.mal_id === genre.mal_id)
        );
        setGenres(uniqueGenres);
      } else {
        setError("Estructura de datos inesperada de la API");
      }
    } catch (err) {
      setError(`Error al cargar los animes: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  // --- FETCH MANGA ---
  const fetchTopManga = async () => {
    try {
      setLoading(true);
      setError(null);

      // Query GraphQL para AniList (tipo MANGA)
      const query = `
      query {
        Page(page: 1, perPage: 50) {
          media(sort: SCORE_DESC, type: MANGA, status: FINISHED) {
            id
            title {
              romaji
              english
            }
            coverImage {
              large
            }
            bannerImage
            description
            averageScore
            startDate {
              year
            }
            chapters
            status
            format
            genres
            staff {
              nodes {
                name {
                  full
                  userPreferred
                }
              }
            }
          }
        }
      }
    `;

      const response = await fetch("https://graphql.anilist.co", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ query }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (data.data && data.data.Page && data.data.Page.media) {
        const mangasData = data.data.Page.media.map((manga, index) => ({
          mal_id: manga.id,
          rank: index + 1,
          title: manga.title.romaji,
          title_english: manga.title.english,
          images: {
            jpg: {
              large_image_url: manga.coverImage.large,
            },
          },
          synopsis:
            manga.description?.replace(/<[^>]*>/g, "") ||
            "Sinopsis no disponible",
          score: manga.averageScore ? manga.averageScore / 10 : 0,
          year: manga.startDate?.year,
          chapters: manga.chapters,
          status: manga.status,
          type: manga.format,
          genres: manga.genres.map((genre) => ({ name: genre, mal_id: genre })),
          authors:
            manga.staff?.nodes?.map((author) => ({
              name: author.name?.full || author.name?.userPreferred || "",
              mal_id: author.name?.full || author.name?.userPreferred || "",
            })) || [],
        }));

        setMangas(mangasData);

        // Extraer géneros únicos
        const allGenres = mangasData.flatMap((manga) => manga.genres || []);
        const uniqueGenres = allGenres.filter(
          (genre, index, self) =>
            index === self.findIndex((g) => g.mal_id === genre.mal_id)
        );
        setGenres(uniqueGenres);
      } else {
        setError("Estructura de datos inesperada de la API");
      }
    } catch (err) {
      setError(`Error al cargar los mangas: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  // --- FILTRO Y ORDEN ANIME ---
  const filterAndSortAnimes = () => {
    let filtered = showFavorites ? [...favorites] : [...animes];

    // Filtro por búsqueda
    if (searchTerm) {
      filtered = filtered.filter(
        (anime) =>
          anime.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          anime.title_english?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filtro por género
    if (selectedGenre) {
      filtered = filtered.filter((anime) =>
        anime.genres?.some((genre) => genre.mal_id === selectedGenre)
      );
    }

    // Ordenamiento
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "score":
          return b.score - a.score;
        case "year":
          return (b.year || 0) - (a.year || 0);
        case "title":
          return a.title.localeCompare(b.title);
        case "rank":
        default:
          return a.rank - b.rank;
      }
    });

    setFilteredAnimes(filtered);
  };

  // --- FILTRO Y ORDEN MANGA ---
  const filterAndSortMangas = () => {
    let filtered = showFavorites ? [...favorites] : [...mangas];

    // Filtro por búsqueda
    if (searchTerm) {
      filtered = filtered.filter(
        (manga) =>
          manga.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          manga.title_english?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filtro por género
    if (selectedGenre) {
      filtered = filtered.filter((manga) =>
        manga.genres?.some((genre) => genre.mal_id === selectedGenre)
      );
    }

    // Ordenamiento
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "score":
          return b.score - a.score;
        case "year":
          return (b.year || 0) - (a.year || 0);
        case "title":
          return a.title.localeCompare(b.title);
        case "rank":
        default:
          return a.rank - b.rank;
      }
    });

    setFilteredMangas(filtered);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedGenre("");
    setSortBy("rank");
    setShowFavorites(false);
  };

  // Función para verificar credenciales
  const verifyCredentials = (email, password) => {
    const user = registeredUsers.find(
      (u) => u.email === email && u.password === password
    );
    return user || null;
  };

  // Función para verificar si el email ya existe
  const isEmailRegistered = (email) => {
    return registeredUsers.some((u) => u.email === email);
  };

  const handleLogin = (userData) => {
    setUser(userData);
    setIsAuthenticated(true);
    localStorage.setItem("animeUser", JSON.stringify(userData));
    setShowLogin(false);
  };

  const handleRegister = (userData) => {
    // Agregar el nuevo usuario a la lista de usuarios registrados
    const newUser = {
      ...userData,
      id: Date.now(),
      avatar: `https://ui-avatars.com/api/?name=${userData.name}&background=667eea&color=fff`,
    };

    const updatedUsers = [...registeredUsers, newUser];
    setRegisteredUsers(updatedUsers);
    localStorage.setItem("animeRegisteredUsers", JSON.stringify(updatedUsers));

    // Iniciar sesión automáticamente
    setUser(newUser);
    setIsAuthenticated(true);
    localStorage.setItem("animeUser", JSON.stringify(newUser));
    setShowRegister(false);
  };

  const handleLogout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem("animeUser");
    setAnimes([]);
    setFilteredAnimes([]);
    setFavorites([]);
    localStorage.removeItem("animeFavorites");
  };

  // Handlers para formularios de autenticación
  const handleLoginSubmit = (formData, setLoginError) => {
    // Verificar credenciales
    const user = verifyCredentials(formData.email, formData.password);

    if (user) {
      handleLogin(user);
    } else {
      setLoginError("Email o contraseña incorrectos");
    }
  };

  const handleRegisterSubmit = (formData, setRegisterError) => {
    // Verificar si el email ya está registrado
    if (isEmailRegistered(formData.email)) {
      setRegisterError("Este email ya está registrado");
      return;
    }

    // Crear nuevo usuario
    const newUser = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
    };

    handleRegister(newUser);
  };

  // Renderizado principal
  return (
    <div className="app">
      <Navbar
        currentSection={currentSection}
        setCurrentSection={setCurrentSection}
        showMobileMenu={showMobileMenu}
        setShowMobileMenu={setShowMobileMenu}
        isAuthenticated={isAuthenticated}
        user={user}
        handleLogout={handleLogout}
        setShowLogin={setShowLogin}
        setShowRegister={setShowRegister}
      />

      <main className="main-content">
        {currentSection === "inicio" && (
          <HomePage
            isAuthenticated={isAuthenticated}
            setShowRegister={setShowRegister}
            setShowLogin={setShowLogin}
          />
        )}
        {currentSection === "anime" && (
          <AnimePage
            isAuthenticated={isAuthenticated}
            loading={loading}
            error={error}
            filteredAnimes={filteredAnimes}
            animes={animes}
            genres={genres}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            selectedGenre={selectedGenre}
            setSelectedGenre={setSelectedGenre}
            sortBy={sortBy}
            setSortBy={setSortBy}
            showFavorites={showFavorites}
            setShowFavorites={setShowFavorites}
            favorites={favorites}
            clearFilters={clearFilters}
            fetchTopAnime={fetchTopAnime}
            selectedAnime={selectedAnime}
            setSelectedAnime={setSelectedAnime}
            showModal={showModal}
            setShowModal={setShowModal}
            toggleFavorite={toggleFavorite}
            isFavorite={isFavorite}
            setShowLogin={setShowLogin}
            setShowRegister={setShowRegister}
          />
        )}
        {currentSection === "mangas" && (
          <MangasPage
            isAuthenticated={isAuthenticated}
            loading={loading}
            error={error}
            filteredMangas={filteredMangas}
            mangas={mangas}
            genres={genres}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            selectedGenre={selectedGenre}
            setSelectedGenre={setSelectedGenre}
            sortBy={sortBy}
            setSortBy={setSortBy}
            showFavorites={showFavorites}
            setShowFavorites={setShowFavorites}
            favorites={favorites}
            clearFilters={clearFilters}
            fetchTopManga={fetchTopManga}
            selectedManga={selectedManga}
            setSelectedManga={setSelectedManga}
            showModal={showModal}
            setShowModal={setShowModal}
            toggleFavorite={toggleFavorite}
            isFavorite={isFavorite}
            setShowLogin={setShowLogin}
            setShowRegister={setShowRegister}
          />
        )}
      </main>

      {/* Formularios de autenticación */}
      {showLogin && (
        <LoginForm
          onLogin={handleLoginSubmit}
          onClose={() => setShowLogin(false)}
          onSwitchToRegister={() => {
            setShowLogin(false);
            setShowRegister(true);
          }}
        />
      )}
      {showRegister && (
        <RegisterForm
          onRegister={handleRegisterSubmit}
          onClose={() => setShowRegister(false)}
          onSwitchToLogin={() => {
            setShowRegister(false);
            setShowLogin(true);
          }}
        />
      )}

      <footer className="footer">
        <p>
          Datos proporcionados por{" "}
          <a
            href="https://anilist.co"
            target="_blank"
            rel="noopener noreferrer"
          >
            AniList
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
