# Proyecto Semanal — Appwise Blog: Navegación Real con React Router 🚀

> 🏠 **Para hacer en casa**  
> 🎯 **Objetivo:** Transformar el blog refactorizado de la Clase 02 en una verdadera SPA con navegación entre páginas.

---

## Misión

Hasta ahora tu blog muestra todo en una sola pantalla: la grilla de artículos. Esta semana vas a convertirlo en una SPA real donde el usuario pueda hacer clic en un artículo y navegar a una página de detalle con su propia URL.

Cuando termines, tu app tendrá:

- La ruta `/` mostrando la grilla de artículos.
- La ruta `/post/:id` mostrando una página de detalle del artículo.
- Un `<Navbar>` y un `<Footer>` visibles en todas las pantallas.
- Una página 404 para URLs inválidas.

---

## Paso 1 — Instalá React Router DOM

Abrí la terminal dentro de la carpeta de tu proyecto del blog y ejecutá:

```bash
npm install react-router-dom
```

Verificá que en tu `package.json` aparezca `react-router-dom` dentro de `dependencies` (no de `devDependencies`).

---

## Paso 2 — Creá la carpeta `src/pages/`

Las **páginas** son componentes que representan pantallas completas de la app. Es una convención muy usada en proyectos reales separarlos de los **componentes** (piezas reutilizables más pequeñas).

Dentro de `src/`, creá la carpeta `pages/`. Tu estructura quedará así:

```
src/
├── components/
│   ├── ArticleCard/
│   ├── Navbar/
│   └── Footer/
├── pages/
│   ├── Home.jsx       ← nueva
│   └── PostDetail.jsx ← nueva
├── App.jsx
└── main.jsx
```

---

## Paso 3 — Creá la página `Home.jsx`

Creá el archivo `src/pages/Home.jsx`. Esta página es la que va a mostrar la grilla de artículos. Mové el contenido principal (la grilla, el título de la sección, etc.) que hoy está en `App.jsx` hacia este nuevo archivo:

```jsx
// src/pages/Home.jsx
import ArticleCard from "../components/ArticleCard/ArticleCard";

// Si tenés los datos en un archivo separado, importalos desde ahí.
// Si los tenés en App.jsx, pasalos como prop o mové el array acá.
import { articulos } from "../data/mockData";

function Home() {
  return (
    <main>
      <h1>Últimos artículos</h1>
      <div className="grilla-articulos">
        {articulos.map((articulo) => (
          <ArticleCard key={articulo.id} articulo={articulo} />
        ))}
      </div>
    </main>
  );
}

export default Home;
```

> 💡 Adaptá los nombres de los imports y las clases CSS según cómo los tengas en tu proyecto. Lo importante es la estructura general.

---

## Paso 4 — Creá la página `PostDetail.jsx`

Creá el archivo `src/pages/PostDetail.jsx`. Por ahora será una página simple que muestre el ID del artículo que recibe por la URL:

```jsx
// src/pages/PostDetail.jsx
import { useParams, Link } from "react-router-dom";

function PostDetail() {
  // useParams lee el parámetro :id de la URL actual
  const { id } = useParams();

  return (
    <main className="max-w-2xl mx-auto px-4 mt-8">
      <Link
        to="/"
        className="text-violet-600 font-semibold hover:text-violet-800 transition-colors"
      >
        ← Volver al blog
      </Link>
      <h1 className="text-3xl font-bold text-gray-900 mt-6">
        Detalle del Post
      </h1>
      <p className="text-gray-800 mt-2">
        Estás viendo el artículo con ID: <strong>{id}</strong>
      </p>
      <p className="text-slate-500 mt-1">
        (En la próxima clase conectaremos este ID con los datos reales del
        artículo.)
      </p>
    </main>
  );
}

export default PostDetail;
```

---

## Paso 5 — Configurá el Router en `App.jsx`

Ahora vas a cablear todo. Abrí `App.jsx` y reescribilo para usar React Router:

```jsx
// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home";
import PostDetail from "./pages/PostDetail";

function App() {
  return (
    <BrowserRouter>
      {/*
        Navbar y Footer están FUERA de <Routes>.
        Esto hace que aparezcan en TODAS las pantallas,
        sin importar la URL en la que esté el usuario.
      */}
      <Navbar />

      <Routes>
        {/* Ruta principal: muestra la grilla de artículos */}
        <Route path="/" element={<Home />} />

        {/* Ruta dinámica: muestra el detalle de un artículo por su ID */}
        <Route path="/post/:id" element={<PostDetail />} />

        {/* Ruta comodín: captura cualquier URL no definida arriba */}
        <Route
          path="*"
          element={
            <div className="text-center py-24">
              <h1 className="text-5xl font-black text-violet-600">
                404 — Página no encontrada
              </h1>
              <Link
                to="/"
                className="inline-block mt-6 text-violet-600 font-semibold hover:underline"
              >
                Volver al inicio
              </Link>
            </div>
          }
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
```

---

## Paso 6 — Actualizá `<ArticleCard>` para usar `<Link>`

Este es el paso más importante para conectar todo. Abrí tu componente `<ArticleCard>` y buscá el botón o enlace de "Leer más". Vas a reemplazarlo por un `<Link>` que apunte a la ruta dinámica `/post/:id`:

**Antes (como lo tenías):**

```jsx
// ❌ Antes: un botón sin navegación
<button onClick={() => console.log("leer más")}>Leer más</button>
```

**Después (con React Router):**

```jsx
// ✅ Después: un Link que navega a la ruta dinámica del post
import { Link } from "react-router-dom";

// Dentro del JSX de ArticleCard, asumiendo que recibís articulo.id como prop:
<Link
  to={`/post/${articulo.id}`}
  className="inline-block px-4 py-2 bg-violet-600 text-white rounded-md font-semibold hover:bg-violet-700 transition-colors"
>
  Leer más →
</Link>;
```

> ⚠️ **Cuidado:** El `articulo.id` tiene que ser el mismo ID que guardás en tu array de datos (`mockData.js`). Si tus artículos tienen `id: 1`, `id: 2`, etc., el link generado será `/post/1`, `/post/2`, etc. — que coincide perfectamente con la ruta `/post/:id`.

---

## Paso 7 — Verificá que funciona

Corré tu app con `npm run dev` y probá el siguiente flujo completo:

1. **La ruta `/`** debe mostrar tu grilla de artículos con el Navbar y el Footer.
2. **Hacé clic en "Leer más"** de cualquier artículo. La URL debe cambiar a `/post/1` (o el ID correspondiente) **sin recargar la página**.
3. **En la página de detalle**, debe aparecer el ID correcto del artículo que clickeaste.
4. **El botón "← Volver al blog"** debe llevarte de vuelta a `/` sin recargar.
5. **Escribí una URL inventada** (ej. `/pagina-que-no-existe`) y verificá que aparezca la pantalla 404.
6. **El Navbar y el Footer** deben verse en todas las pantallas.

---

## ✅ Checklist de entrega

Antes de dar por terminado el proyecto, verificá que:

- [ ] `react-router-dom` está instalado (`package.json` lo muestra en `dependencies`).
- [ ] Existe la carpeta `src/pages/` con `Home.jsx` y `PostDetail.jsx`.
- [ ] `App.jsx` usa `<BrowserRouter>`, `<Routes>` y `<Route>`.
- [ ] `<Navbar>` y `<Footer>` están **fuera** del componente `<Routes>`.
- [ ] Existe una `<Route path="/" element={<Home />} />`.
- [ ] Existe una `<Route path="/post/:id" element={<PostDetail />} />`.
- [ ] Existe una `<Route path="*">` para el 404.
- [ ] `<ArticleCard>` usa `<Link to={/post/${id}`}>`en vez de`<button>`o`<a href>`.
- [ ] `PostDetail.jsx` usa `useParams()` y muestra el ID en pantalla.
- [ ] Al hacer clic en "Leer más", la URL cambia sin recargar la página.

---

## 🌟 Desafío extra (opcional)

Si terminás todo lo anterior y querés ir más lejos:

**Conectá el ID con los datos reales.** En `PostDetail.jsx`, importá tu array de artículos desde `mockData.js` y usá el `id` de `useParams()` para encontrar el artículo correspondiente con `.find()`. Mostrá el título, la imagen y el contenido completo del artículo en vez del simple mensaje de "Estás viendo el post con ID X".

```jsx
import { useParams, Link } from "react-router-dom";
import { articulos } from "../data/mockData";

function PostDetail() {
  const { id } = useParams();
  const articulo = articulos.find((a) => a.id === Number(id));

  if (!articulo) {
    return <p>Artículo no encontrado.</p>;
  }

  return (
    <article className="max-w-2xl mx-auto px-4 mt-8">
      <Link
        to="/"
        className="text-violet-600 font-semibold hover:text-violet-800 transition-colors"
      >
        ← Volver al blog
      </Link>
      <h1 className="text-3xl font-bold text-gray-900 mt-6">
        {articulo.titulo}
      </h1>
      <p className="text-gray-700 mt-4 leading-relaxed">{articulo.contenido}</p>
    </article>
  );
}
```

> Recordá que `useParams()` devuelve strings, así que necesitás convertir el id con `Number(id)` antes de compararlo con los IDs numéricos de tu array.
